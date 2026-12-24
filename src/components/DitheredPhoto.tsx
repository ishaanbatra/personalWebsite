import { useEffect, useRef } from 'react';

type DitheredPhotoProps = {
  src: string;
  alt: string;
  className?: string;
  /** Shown on hover in place of the original. Must share its framing. */
  hoverSrc?: string;
  /** Vertical focus of the crop, 0 to 1. Keep it equal to the CSS `object-position`. */
  focusY?: number;
};

/** CSS pixels per dither dot. */
const DOT = 1;
const MAROON = [122, 31, 61];
const PAPER = [233, 223, 207];

const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26,
  12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22,
  3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25,
  15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21
].map((v) => (v + 0.5) / 64);

const drawDither = (canvas: HTMLCanvasElement, image: HTMLImageElement, focusY: number) => {
  const box = image.getBoundingClientRect();
  const c = canvas.getContext('2d', { willReadFrequently: true });
  if (!c || !box.width || !box.height || !image.naturalWidth) return;

  const W = Math.round(box.width / DOT);
  const H = Math.round(box.height / DOT);
  canvas.width = W;
  canvas.height = H;

  // Same crop as `object-fit: cover`.
  const scale = Math.max(W / image.naturalWidth, H / image.naturalHeight);
  const w = image.naturalWidth * scale;
  const h = image.naturalHeight * scale;
  c.imageSmoothingQuality = 'high';
  c.drawImage(image, (W - w) / 2, (H - h) * focusY, w, h);

  const frame = c.getImageData(0, 0, W, H);
  const d = frame.data;
  const light = new Float32Array(W * H);
  for (let i = 0; i < light.length; i++) {
    light[i] = (d[i * 4] * 0.299 + d[i * 4 + 1] * 0.587 + d[i * 4 + 2] * 0.114) / 255;
  }

  // Stretch the levels and sharpen, so faces survive being two colours.
  const sorted = Float32Array.from(light).sort();
  const low = sorted[Math.floor(light.length * 0.03)];
  const range = sorted[Math.floor(light.length * 0.97)] - low || 1;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let sum = 0;
      let count = 0;
      for (let j = Math.max(0, y - 2); j <= Math.min(H - 1, y + 2); j++) {
        for (let i = Math.max(0, x - 2); i <= Math.min(W - 1, x + 2); i++) {
          sum += light[j * W + i];
          count++;
        }
      }
      const v = light[y * W + x];
      const level = (v + (v - sum / count) * 1.1 - low) / range;
      const tone = Math.pow(Math.max(0, Math.min(1, level)), 0.85);
      const ink = tone > BAYER[(y & 7) * 8 + (x & 7)] ? PAPER : MAROON;
      const k = (y * W + x) * 4;
      d[k] = ink[0];
      d[k + 1] = ink[1];
      d[k + 2] = ink[2];
      d[k + 3] = 255;
    }
  }
  c.putImageData(frame, 0, 0);
};

/** A photo printed in maroon dots. Hovering brings the original, or `hoverSrc`, through. */
const DitheredPhoto = ({ src, alt, className = '', hoverSrc, focusY = 0.5 }: DitheredPhotoProps) => {
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const image = imageRef.current;
    const canvas = canvasRef.current;
    if (!image || !canvas) return undefined;

    const draw = () => drawDither(canvas, image, focusY);
    const observer = new ResizeObserver(draw);
    observer.observe(image);
    image.addEventListener('load', draw);

    return () => {
      observer.disconnect();
      image.removeEventListener('load', draw);
    };
  }, [focusY]);

  return (
    <div className={`dithered-photo ${className}`}>
      {/* crossOrigin lets the canvas read pixels from Spotify's image server. */}
      <img ref={imageRef} src={src} alt={alt} crossOrigin="anonymous" />
      {hoverSrc && <img className="dithered-photo-hover" src={hoverSrc} alt="" />}
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
};

export default DitheredPhoto;
