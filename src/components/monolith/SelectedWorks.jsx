import React, { useEffect, useRef, useCallback, useState } from 'react';
import { useLenis } from 'lenis/react';
import { Code, Plus, Trash2 } from 'lucide-react';
import StarBorder from './StarBorder';
import './ScrollStack.css';

const BASE_CONFIG = {
  itemDistance: 100,
  itemScale: 0.015,
  itemStackDistance: 18,
  stackPosition: 0.08,
  scaleEndPosition: 0.05,
  baseScale: 0.92,
};

function ScrollStackCard({ project, index }) {
  const stackStr = Array.isArray(project.tech)
    ? project.tech.join(' / ')
    : project.tech || '';
  const liveHref =
    project.live && project.live !== '#'
      ? project.live
      : project.github && project.github !== '#'
      ? project.github
      : '#work';
  const ctaLabel =
    project.live && project.live !== '#'
      ? 'Live Project'
      : project.github && project.github !== '#'
      ? 'View on Github'
      : 'Featured Work';
  const isExternal = liveHref.startsWith('http');

  return (
    <StarBorder
      as="div"
      className="scroll-stack-card"
      color="#00f2fe, #4facfe, #7000ff"
      speed="8s"
    >
      <div className="card-top-row">
        <div className="id-brand-group">
          <span className="huge-number">{String(index + 1).padStart(3, '0')}</span>
          <div className="client-info">
            <span className="label">{project.title}</span>
            <span className="client-name">{stackStr}</span>
          </div>
        </div>

        <StarBorder
          as="a"
          href={liveHref}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className="live-btn-star"
          color="#f6d365, #fda085"
          speed="3s"
        >
          {ctaLabel}
        </StarBorder>
      </div>

      <div className="content-grid">
        {project.image ? (
          <img
            src={project.image}
            className="main-image w-full h-auto object-contain"
            alt={project.title}
            onLoad={() => window.dispatchEvent(new Event('resize'))}
          />
        ) : (
          <div className="main-image bg-[#0a0a0d] border border-white/15 relative overflow-hidden flex flex-col justify-between p-6 sm:p-8">
            <div
              className={`absolute inset-0 bg-gradient-to-br ${
                project.color || 'from-cyan-500/20 via-blue-600/10 to-purple-700/25'
              } opacity-80 pointer-events-none`}
            />
            <div className="relative z-10 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-white/60">
              <span>SYSTEM_{String(index + 1).padStart(3, '0')}</span>
              <Code className="w-5 h-5 text-white/50" />
            </div>
            <div className="relative z-10 my-auto">
              <div className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white/95 leading-tight">
                {project.title}
              </div>
            </div>
            <div className="relative z-10 flex flex-wrap gap-2">
              {(Array.isArray(project.tech)
                ? project.tech
                : (project.tech || '').split(',').map((s) => s.trim())
              )
                .filter(Boolean)
                .map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-3 py-1 rounded-full border border-white/20 bg-black/70 text-[11px] font-mono text-white/90"
                  >
                    {tech}
                  </span>
                ))}
            </div>
          </div>
        )}
        <div className="project-description">
          <p>{project.description}</p>
        </div>
      </div>
    </StarBorder>
  );
}

export default function SelectedWorks({
  projects = [],
  isEditMode = false,
  setEditableProjects = () => {},
}) {
  const cardsRef = useRef([]);
  const cardOffsetsRef = useRef([]);
  const endOffsetRef = useRef(0);
  const stackInnerRef = useRef(null);
  const stackInnerTopRef = useRef(0);
  const voidContainerRef = useRef(null);
  const kineticWheelRef = useRef(null);
  const threadPathRef = useRef(null);
  const figureGroupRef = useRef(null);
  const threadLenRef = useRef(0);

  const textAnalyzeRef = useRef(null);
  const textDesignRef = useRef(null);
  const textBuildRef = useRef(null);
  const textDeliverRef = useRef(null);

  const readyRef = useRef(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useLenis(({ scroll }) => {
    if (!readyRef.current || isEditMode) return;

    const cards = cardsRef.current;
    const cardOffsets = cardOffsetsRef.current;
    const endElementTop = endOffsetRef.current;
    const stackInnerTop = stackInnerTopRef.current;

    if (!cards.length || !cardOffsets.length) return;

    const containerHeight = window.innerHeight;
    const firstCardHeight = cards[0].offsetHeight;

    const stackPositionPx = (containerHeight - firstCardHeight) / 2;
    const scaleEndPositionPx =
      stackPositionPx -
      (BASE_CONFIG.stackPosition - BASE_CONFIG.scaleEndPosition) * containerHeight;

    const lastCardTop = cardOffsets[cards.length - 1];
    const triggerEndLast = lastCardTop - scaleEndPositionPx;

    const voidStart = triggerEndLast;
    const voidDistance = containerHeight * 1.2;
    let voidProgress = 0;

    if (scroll > voidStart) {
      voidProgress = (scroll - voidStart) / voidDistance;
      voidProgress = Math.min(Math.max(voidProgress, 0), 1);
    }

    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      const cardTop = cardOffsets[i];
      const triggerStart = cardTop - stackPositionPx - BASE_CONFIG.itemStackDistance * i;
      const triggerEnd = cardTop - scaleEndPositionPx;
      const pinStart = triggerStart;
      const pinEnd = Math.max(
        endElementTop - containerHeight * 0.5,
        voidStart + voidDistance
      );

      let scaleProgress = 0;
      if (scroll >= triggerEnd) {
        scaleProgress = 1;
      } else if (scroll > triggerStart) {
        scaleProgress = (scroll - triggerStart) / (triggerEnd - triggerStart);
      }

      scaleProgress = Math.min(Math.max(scaleProgress, 0), 1);

      const targetScale = BASE_CONFIG.baseScale + i * BASE_CONFIG.itemScale;
      const scale = Number((1 - scaleProgress * (1 - targetScale)).toFixed(4));

      let translateY = 0;
      if (scroll >= pinStart && scroll <= pinEnd) {
        translateY = scroll - cardTop + stackPositionPx + BASE_CONFIG.itemStackDistance * i;
      } else if (scroll > pinEnd) {
        translateY = pinEnd - cardTop + stackPositionPx + BASE_CONFIG.itemStackDistance * i;
      }

      card.style.transform = `translate3d(0, ${Math.round(translateY * 10) / 10}px, 0) scale(${scale})`;
    }

    const voidContainer = voidContainerRef.current;
    const stackInner = stackInnerRef.current;

    if (voidContainer && stackInner) {
      const originY = scroll + containerHeight / 2 - stackInnerTop;
      stackInner.style.perspectiveOrigin = `50% ${originY}px`;
      stackInner.style.perspective = '1500px';

      if (voidProgress > 0) {
        if (isMobile) {
          const fadeOutProgress = Math.min(voidProgress / 0.25, 1);
          const currentOpacity = 1 - fadeOutProgress;

          voidContainer.style.transformOrigin = `50% ${originY}px`;
          voidContainer.style.transform = 'translate3d(0, 0, 0) scale(1)';
          voidContainer.style.opacity = Math.max(0, currentOpacity).toFixed(3);
          voidContainer.style.visibility = fadeOutProgress >= 1 ? 'hidden' : 'visible';
        } else {
          const easeScale = Math.pow(voidProgress, 1.5);
          const currentZ = -easeScale * 3000;
          const currentScale = 1 - easeScale;
          const currentOpacity = 1 - Math.pow(voidProgress, 2.5);

          voidContainer.style.transformOrigin = `50% ${originY}px`;
          voidContainer.style.transform = `translate3d(0, 0, ${currentZ}px) scale(${Math.max(
            0,
            currentScale
          ).toFixed(4)})`;
          voidContainer.style.opacity = Math.max(0, currentOpacity).toFixed(3);
          voidContainer.style.visibility = voidProgress >= 1 ? 'hidden' : 'visible';
        }
      } else {
        voidContainer.style.transformOrigin = '';
        voidContainer.style.transform = '';
        voidContainer.style.opacity = '1';
        voidContainer.style.visibility = 'visible';
      }
    }

    const thread = threadPathRef.current;
    const threadLen = threadLenRef.current;

    if (thread && threadLen > 0 && isMobile) {
      let drawP = 0;
      if (voidProgress > 0.2) {
        drawP = (voidProgress - 0.2) / 0.8;
      }
      drawP = Math.min(Math.max(drawP, 0), 1);
      thread.style.strokeDasharray = `${threadLen}`;
      thread.style.strokeDashoffset = `${(threadLen * (1 - drawP)).toFixed(2)}`;

      const animateText = (ref, targetP) => {
        if (!ref.current) return;
        const threshold = 0.15;
        const dist = Math.abs(drawP - targetP);
        const intensity = dist < threshold ? 1 - dist / threshold : 0;
        const opacity = 0.3 + 0.7 * intensity;
        const scale = 1 + 0.05 * intensity;

        ref.current.style.opacity = opacity.toFixed(2);
        ref.current.style.transform = `scale(${scale})`;
        ref.current.style.transformOrigin = 'center';
        ref.current.style.transformBox = 'fill-box';
      };

      animateText(textAnalyzeRef, 0.04);
      animateText(textDesignRef, 0.2);
      animateText(textBuildRef, 0.4);
      animateText(textDeliverRef, 0.6);
    }

    const kineticWheel = kineticWheelRef.current;
    if (kineticWheel) {
      if (scroll > endElementTop + containerHeight * 1.2 + containerHeight * 0.2) {
        kineticWheel.style.display = 'none';
        kineticWheel.style.visibility = 'hidden';
      } else if (voidProgress > 0) {
        kineticWheel.style.display = 'block';
        kineticWheel.style.visibility = 'visible';

        if (isMobile) {
          let figOpacity = 0;
          if (voidProgress <= 0.25) {
            figOpacity = 0.5 * (voidProgress / 0.25);
          } else if (voidProgress <= 0.5) {
            figOpacity = 0.5 + 0.5 * ((voidProgress - 0.25) / 0.25);
          } else {
            figOpacity = 1;
          }

          kineticWheel.style.opacity = figOpacity.toFixed(3);
          kineticWheel.style.transform = 'translate3d(0, 0, 0)';

          if (figureGroupRef.current) {
            if (voidProgress >= 0.8) {
              const textFade = 1 - (voidProgress - 0.8) / 0.2;
              figureGroupRef.current.style.opacity = Math.max(0, textFade).toFixed(3);
            } else {
              figureGroupRef.current.style.opacity = '1';
            }
          }
        } else {
          kineticWheel.style.opacity = Math.min(voidProgress * 4, 1).toFixed(3);
          const targetRotation = 180 * (1 - voidProgress);
          kineticWheel.style.transformOrigin = '50% 100%';
          kineticWheel.style.transform = `rotate(${targetRotation}deg)`;
        }
      } else {
        kineticWheel.style.display = 'block';
        kineticWheel.style.opacity = '0';
        kineticWheel.style.visibility = 'hidden';
        if (isMobile) {
          kineticWheel.style.transform = 'translate3d(0, 0, 0)';
          if (figureGroupRef.current) figureGroupRef.current.style.opacity = '1';
        } else {
          kineticWheel.style.transform = 'rotate(180deg)';
        }
      }
    }
  });

  const cachePositions = useCallback(() => {
    if (isEditMode) return;
    readyRef.current = false;
    const cards = Array.from(document.querySelectorAll('.scroll-stack-card'));
    cardsRef.current = cards;
    cards.forEach((card) => {
      card.style.transform = '';
    });
    if (voidContainerRef.current) {
      voidContainerRef.current.style.transform = '';
      voidContainerRef.current.style.transformOrigin = '';
    }
    if (kineticWheelRef.current) kineticWheelRef.current.style.transform = '';

    if (threadPathRef.current && isMobile) {
      try {
        const len = threadPathRef.current.getTotalLength();
        if (len > 0) {
          threadLenRef.current = len;
          threadPathRef.current.style.strokeDasharray = `${len}`;
          threadPathRef.current.style.strokeDashoffset = `${len}`;
        }
      } catch {
        // ignore SVG length errors if hidden
      }
    }

    const scrollY = window.scrollY;
    cardOffsetsRef.current = cards.map(
      (card) => card.getBoundingClientRect().top + scrollY
    );
    const endElement = document.querySelector('.scroll-stack-end');
    if (endElement) endOffsetRef.current = endElement.getBoundingClientRect().top + scrollY;
    if (stackInnerRef.current) {
      stackInnerTopRef.current = stackInnerRef.current.getBoundingClientRect().top + scrollY;
    }
    readyRef.current = true;
  }, [isMobile, isEditMode]);

  useEffect(() => {
    if (isEditMode) return;
    const cards = Array.from(document.querySelectorAll('.scroll-stack-card'));
    cards.forEach((card, i) => {
      if (i < cards.length - 1) card.style.marginBottom = `${BASE_CONFIG.itemDistance}px`;
      card.style.willChange = 'transform';
      card.style.transformOrigin = 'top center';
    });
    const resizeObserver = new ResizeObserver(() => cachePositions());
    cards.forEach((card) => resizeObserver.observe(card));
    cachePositions();
    const initTimer = setTimeout(cachePositions, 120);
    window.addEventListener('resize', cachePositions, { passive: true });
    return () => {
      clearTimeout(initTimer);
      resizeObserver.disconnect();
      window.removeEventListener('resize', cachePositions);
    };
  }, [cachePositions, projects.length, isEditMode]);

  if (isEditMode) {
    return (
      <section className="min-h-screen bg-black text-white font-sans relative pb-24">
        <div className="w-full h-[25vh] md:h-[35vh] border-b border-white/20 overflow-hidden flex items-center relative z-10 bg-black">
          <div className="marquee-selected-works">
            <div className="marquee-selected-works__track">
              {[0, 1, 2, 3].map((blockIndex) => (
                <div key={blockIndex} className="marquee-selected-works__segment">
                  <span className="marquee-selected-works__text">Selected Works</span>
                  <span className="marquee-selected-works__dash">—</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="max-w-5xl mx-auto px-6 py-16 space-y-8">
          {projects.map((proj, idx) => (
            <div key={idx} className="border border-white/25 rounded-3xl p-6 space-y-4 bg-black">
              <div className="flex justify-between items-center border-b border-white/15 pb-3">
                <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
                  Edit Project #{String(idx + 1).padStart(3, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => setEditableProjects(projects.filter((_, i) => i !== idx))}
                  className="text-red-400 hover:text-red-300 p-1"
                  title="Delete Project"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <input
                type="text"
                value={proj.title}
                onChange={(e) =>
                  setEditableProjects(
                    projects.map((p, i) => (i === idx ? { ...p, title: e.target.value } : p))
                  )
                }
                className="w-full bg-white/5 border border-white/20 rounded-lg px-3 py-2 text-lg font-bold text-white outline-none focus:border-white"
              />
              <textarea
                rows={3}
                value={proj.description}
                onChange={(e) =>
                  setEditableProjects(
                    projects.map((p, i) =>
                      i === idx ? { ...p, description: e.target.value } : p
                    )
                  )
                }
                className="w-full bg-white/5 border border-white/20 rounded-lg px-3 py-2 text-sm text-white/90 outline-none focus:border-white resize-none"
              />
              <input
                type="text"
                value={Array.isArray(proj.tech) ? proj.tech.join(', ') : proj.tech || ''}
                onChange={(e) =>
                  setEditableProjects(
                    projects.map((p, i) =>
                      i === idx
                        ? { ...p, tech: e.target.value.split(',').map((s) => s.trim()) }
                        : p
                    )
                  )
                }
                placeholder="React, Node.js, Firebase"
                className="w-full bg-white/5 border border-white/20 rounded-lg px-3 py-2 text-xs font-mono text-white/80 outline-none focus:border-white"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={proj.live || ''}
                  onChange={(e) =>
                    setEditableProjects(
                      projects.map((p, i) => (i === idx ? { ...p, live: e.target.value } : p))
                    )
                  }
                  placeholder="Live URL"
                  className="w-full bg-white/5 border border-white/20 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-white"
                />
                <input
                  type="text"
                  value={proj.github || ''}
                  onChange={(e) =>
                    setEditableProjects(
                      projects.map((p, i) =>
                        i === idx ? { ...p, github: e.target.value } : p
                      )
                    )
                  }
                  placeholder="GitHub URL"
                  className="w-full bg-white/5 border border-white/20 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-white"
                />
              </div>
            </div>
          ))}
          <div className="text-center">
            <button
              type="button"
              onClick={() =>
                setEditableProjects([
                  ...projects,
                  {
                    title: 'New Project',
                    description: 'Project description goes here.',
                    tech: ['React', 'Node.js'],
                    live: '#',
                    github: '#',
                  },
                ])
              }
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/40 hover:bg-white hover:text-black text-xs font-bold uppercase tracking-widest transition"
            >
              <Plus className="w-4 h-4" /> Add New Project
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-black text-white font-sans relative">
      <div className="w-full h-[25vh] md:h-[25vh] lg:h-[70vh] border-b border-white/20 overflow-hidden flex items-center relative z-10 bg-black">
        <div className="marquee-selected-works">
          <div className="marquee-selected-works__track">
            {[0, 1, 2, 3].map((blockIndex) => (
              <div
                key={blockIndex}
                className="marquee-selected-works__segment"
                aria-hidden={blockIndex > 0 ? 'true' : undefined}
              >
                <span className="marquee-selected-works__text">Selected Works</span>
                <span className="marquee-selected-works__dash">—</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        ref={stackInnerRef}
        className="scroll-stack-inner px-6 md:px-12 lg:px-16"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          ref={voidContainerRef}
          className="void-container relative w-full flex flex-col items-center justify-center"
          style={{ willChange: 'transform, opacity', transformStyle: 'preserve-3d' }}
        >
          {projects.map((project, index) => (
            <ScrollStackCard key={index} project={project} index={index} />
          ))}
        </div>
        <div className="scroll-stack-end pointer-events-none h-[120vh]" />
      </div>

      <div
        ref={kineticWheelRef}
        className="kinetic-wheel pointer-events-none"
        style={{
          position: 'fixed',
          top: isMobile ? '50%' : 'auto',
          bottom: isMobile ? 'auto' : '-18vh',
          left: '0',
          width: '100vw',
          height: isMobile ? '100vw' : 'auto',
          marginTop: isMobile ? 'calc(-50vw)' : '0',
          zIndex: 0,
          visibility: 'hidden',
          opacity: 0,
          willChange: 'transform, opacity',
        }}
      >
        {isMobile ? (
          <svg viewBox="0 0 1500 2000" className="w-full h-full" style={{ overflow: 'visible' }}>
            <defs>
              <linearGradient id="line-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                <stop offset="15%" stopColor="rgba(255,255,255,0.7)" />
                <stop offset="85%" stopColor="rgba(255,255,255,0.7)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="8" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <path
              ref={threadPathRef}
              d="M 750,0 L 750,250 C 750,550 250,500 250,800 C 250,1100 1250,1050 1250,1350 C 1250,1650 750,1600 750,1900 L 750,3000"
              fill="none"
              stroke="url(#line-gradient)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <g ref={figureGroupRef}>
              <text
                ref={textAnalyzeRef}
                x="750"
                y="150"
                fill="#ffffff"
                style={{ fontFamily: 'sans-serif', fontWeight: 800, fontSize: '100px', opacity: 0.3 }}
                textAnchor="middle"
                dy=".3em"
              >
                ANALYZE
              </text>
              <circle cx="750" cy="250" r="15" fill="#ffffff" filter="url(#glow)" />

              <text
                ref={textDesignRef}
                x="250"
                y="700"
                fill="#ffffff"
                style={{ fontFamily: 'sans-serif', fontWeight: 800, fontSize: '100px', opacity: 0.3 }}
                textAnchor="middle"
                dy=".3em"
              >
                DESIGN
              </text>
              <circle cx="250" cy="800" r="15" fill="#ffffff" filter="url(#glow)" />

              <text
                ref={textBuildRef}
                x="1250"
                y="1250"
                fill="#ffffff"
                style={{ fontFamily: 'sans-serif', fontWeight: 800, fontSize: '100px', opacity: 0.3 }}
                textAnchor="middle"
                dy=".3em"
              >
                BUILD
              </text>
              <circle cx="1250" cy="1350" r="15" fill="#ffffff" filter="url(#glow)" />

              <text
                ref={textDeliverRef}
                x="750"
                y="1800"
                fill="#ffffff"
                style={{ fontFamily: 'sans-serif', fontWeight: 800, fontSize: '100px', opacity: 0.3 }}
                textAnchor="middle"
                dy=".3em"
              >
                DELIVER
              </text>
              <circle cx="750" cy="1900" r="20" fill="#ffffff" filter="url(#glow)" />
            </g>
          </svg>
        ) : (
          <svg viewBox="0 0 3000 1500" className="w-full h-auto" style={{ overflow: 'visible' }}>
            <path id="arc-path" d="M 400,1500 A 1100,1100 0 0,1 2600,1500" fill="none" stroke="none" />
            {[
              { text: 'ANALYZE', offset: '15%' },
              { text: '●', offset: '27%' },
              { text: 'DESIGN', offset: '38%' },
              { text: '●', offset: '50%' },
              { text: 'BUILD', offset: '62%' },
              { text: '●', offset: '73%' },
              { text: 'DELIVER', offset: '85%' },
            ].map((item, i) => (
              <text
                key={i}
                fill="#ffffff"
                style={{
                  fontFamily: 'sans-serif',
                  fontWeight: 800,
                  fontSize: item.text === '●' ? '50px' : '100px',
                  textTransform: 'uppercase',
                }}
                dy={item.text === '●' ? '-18' : '0'}
              >
                <textPath href="#arc-path" startOffset={item.offset} textAnchor="middle">
                  {item.text}
                </textPath>
              </text>
            ))}
          </svg>
        )}
      </div>
    </section>
  );
}
