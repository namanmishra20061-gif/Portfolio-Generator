import React, { useEffect, useRef, useState } from 'react';

const DEFAULT_DOT = `export EDITOR=nvim
export PATH="$HOME/.local/bin:$HOME/.cargo/bin:$PATH"
alias gs='git status -sb' ll='ls -lah' v=nvim
setopt hist_ignore_dups share_history
[init] defaultBranch = main
vim.opt.number = true vim.opt.relativenumber = true
set -g mouse on set -g base-index 1
Host prod HostName prod.local ForwardAgent yes
`;

const NOISE = '!#$%&*+-./:;<=>?@[]^_{|}~0123456789abcdefghijklmnopqrstuvwxyz';

export default function AsciiArtCanvas({
  artData,
  align = 'end',
  dotSource = DEFAULT_DOT,
  delay = 0,
  className = '',
}) {
  const boxRef = useRef(null);
  const canvasRef = useRef(null);
  const [inView, setInView] = useState(align === 'end');

  useEffect(() => {
    if (align === 'end') {
      setInView(true);
      return;
    }
    const el = boxRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          io.disconnect();
          setInView(true);
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [align]);

  useEffect(() => {
    if (!inView || !artData || !artData.lv || !artData.lv.length) return;
    const box = boxRef.current;
    const cv = canvasRef.current;
    if (!box || !cv) return;

    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const dotChars = (dotSource || DEFAULT_DOT).replace(/\s+/g, '') || '01';
    const rootStyle = getComputedStyle(box.closest('.term-root') || document.documentElement);
    const ramp = Array.from({ length: 8 }, (_, i) =>
      rootStyle.getPropertyValue(`--glyph-${i}`).trim() || '#34d399'
    );
    const hot = rootStyle.getPropertyValue('--color-accent').trim() || '#4ade80';

    const still =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const cells = [];
    let k = 0;
    artData.lv.forEach((row, y) => {
      for (let x = 0; x < row.length; x++) {
        const v = Number(row[x]);
        if (v > 0) {
          cells.push({
            x,
            y,
            v,
            ch: dotChars[k++ % dotChars.length],
            at: 0,
            heat: 0,
          });
        }
      }
    });

    const grid = new Map(cells.map((c) => [c.y * artData.cols + c.x, c]));
    let cw = 0, ch = 0, ox = 0, oy = 0, fs = 0, t0 = 0, raf = 0;
    let disposed = false;

    const size = () => {
      const r = box.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = Math.min(r.width / artData.cols, r.height / (artData.rows * artData.ratio));
      ch = cw * artData.ratio;
      fs = Math.max(2, cw * 1.62);
      ox = align === 'end' ? r.width - cw * artData.cols : 0;
      oy = r.height - ch * artData.rows;
      cv.width = r.width * dpr;
      cv.height = r.height * dpr;
      cv.style.width = `${r.width}px`;
      cv.style.height = `${r.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
    };

    const fontForLevel = (v) => {
      const weight = v > 6 ? 700 : 500;
      const scale = 0.62 + 0.38 * Math.min(1, v / 6);
      return `${weight} ${(scale * fs).toFixed(2)}px "Martian Mono", ui-monospace, monospace`;
    };

    const draw = (now) => {
      raf = 0;
      if (disposed) return;
      const t = now - t0;
      let busy = false;
      let last = -1;
      ctx.clearRect(0, 0, cv.width, cv.height);

      for (const c of cells) {
        const px = ox + c.x * cw + cw / 2;
        const py = oy + c.y * ch + ch / 2;
        if (t < c.at) {
          busy = true;
          continue;
        }
        const lvl = c.heat > 0.04 || t < c.at + 260 ? 8 : c.v;
        if (lvl !== last) {
          ctx.font = fontForLevel(lvl);
          last = lvl;
        }
        if (t < c.at + 260) {
          busy = true;
          ctx.fillStyle = ramp[Math.min(7, c.v + 1)];
          ctx.fillText(NOISE[(Math.random() * NOISE.length) | 0], px, py);
          continue;
        }
        if (c.heat > 0.04) {
          busy = true;
          ctx.fillStyle = c.heat > 0.5 ? hot : ramp[Math.min(7, c.v + 2)];
          ctx.fillText(
            c.heat > 0.25 ? NOISE[(Math.random() * NOISE.length) | 0] : c.ch,
            px,
            py
          );
          c.heat *= 0.9;
          continue;
        }
        c.heat = 0;
        ctx.fillStyle = ramp[Math.max(0, Math.min(7, c.v - 1))];
        ctx.fillText(c.ch, px, py);
      }

      if (busy && !disposed) {
        raf = requestAnimationFrame(draw);
      }
    };

    const kick = () => {
      if (!raf && !disposed) raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (disposed) return;
      size();
      cells.forEach((c) => {
        c.at = still
          ? -1e6
          : delay + c.y * (1100 / artData.rows) + Math.random() * 420;
      });
      t0 = performance.now();
      kick();
    };

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            size();
            kick();
          })
        : null;
    if (ro) ro.observe(box);

    const onPointerMove = (e) => {
      if (still || cw === 0 || ch === 0) return;
      const r = cv.getBoundingClientRect();
      const gx = (e.clientX - r.left - ox) / cw;
      const gy = (e.clientY - r.top - oy) / ch;
      const R = 7;
      for (let y = Math.floor(gy - R / 2); y <= gy + R / 2; y++) {
        for (let x = Math.floor(gx - R); x <= gx + R; x++) {
          const c = grid.get(y * artData.cols + x);
          if (!c) continue;
          const d = Math.hypot((x - gx) / R, (y - gy) / (R / 2));
          if (d < 1) c.heat = Math.max(c.heat, 1 - d);
        }
      }
      kick();
    };

    box.addEventListener('pointermove', onPointerMove);

    const fontPromise =
      document.fonts && document.fonts.load
        ? document.fonts.load('500 12px "Martian Mono"').catch(() => {})
        : Promise.resolve();
    fontPromise.then(start, start);

    return () => {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
      box.removeEventListener('pointermove', onPointerMove);
    };
  }, [inView, artData, align, dotSource, delay]);

  return (
    <div ref={boxRef} className={`term-art ${className}`}>
      <canvas ref={canvasRef} className="term-art__canvas" />
    </div>
  );
}
