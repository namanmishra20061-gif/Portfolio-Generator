// Rasterize any text string (e.g., user's name) into an ASCII luminance grid { cols, rows, ratio, lv }
export function rasterizeTextToArt(rawText, cols = 220, rows = 34) {
  const text = (rawText || 'PORTFOLIO').trim().toUpperCase().slice(0, 14);
  const cv = document.createElement('canvas');
  cv.width = cols;
  cv.height = rows;
  const ctx = cv.getContext('2d');
  ctx.clearRect(0, 0, cols, rows);

  let fontSize = Math.floor(rows * 0.92);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = `900 ${fontSize}px "Inter", "Martian Mono", sans-serif`;

  const measured = ctx.measureText(text).width;
  if (measured > cols - 4) {
    fontSize = Math.max(10, Math.floor(fontSize * ((cols - 4) / measured)));
    ctx.font = `900 ${fontSize}px "Inter", "Martian Mono", sans-serif`;
  }

  ctx.fillStyle = '#ffffff';
  ctx.fillText(text, 2, rows / 2 + 1);

  const img = ctx.getImageData(0, 0, cols, rows).data;
  const lv = [];
  for (let y = 0; y < rows; y++) {
    let rowStr = '';
    for (let x = 0; x < cols; x++) {
      const alpha = img[(y * cols + x) * 4 + 3];
      const level = alpha > 20 ? Math.min(8, Math.max(1, Math.round((alpha / 255) * 8))) : 0;
      rowStr += String(level);
    }
    lv.push(rowStr);
  }
  return { cols, rows, ratio: 1.85, lv };
}

// Rasterize an uploaded portrait image into a glowing green phosphor glyph grid
export function rasterizeImageToArt(imageSrc, cols = 120, rows = 96) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (imageSrc && !imageSrc.startsWith('data:')) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => {
      const cv = document.createElement('canvas');
      cv.width = cols;
      cv.height = rows;
      const ctx = cv.getContext('2d');

      const targetAspect = cols / (rows * 1.85);
      const srcAspect = img.width / img.height;
      let sx = 0, sy = 0, sw = img.width, sh = img.height;
      if (srcAspect > targetAspect) {
        sw = img.height * targetAspect;
        sx = (img.width - sw) / 2;
      } else {
        sh = img.width / targetAspect;
        sy = (img.height - sh) / 3;
      }

      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
      const data = ctx.getImageData(0, 0, cols, rows).data;
      const lv = [];
      for (let y = 0; y < rows; y++) {
        let rowStr = '';
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const a = data[i + 3] / 255;
          const lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
          const val = lum * a;
          const level = val > 0.08 ? Math.min(8, Math.max(1, Math.round(val * 8))) : 0;
          rowStr += String(level);
        }
        lv.push(rowStr);
      }
      resolve({ cols, rows, ratio: 1.85, lv });
    };
    img.onerror = reject;
    img.src = imageSrc;
  });
}
