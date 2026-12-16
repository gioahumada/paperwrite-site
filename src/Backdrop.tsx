import { useEffect, useRef } from "react";

/** An 8×8 Bayer matrix, 0 to 1: the order dots appear in as a shade darkens. */
const BAYER = (() => {
  let m = [
    [0, 2],
    [3, 1],
  ];
  for (let n = 2; n < 8; n *= 2) {
    const next = Array.from({ length: n * 2 }, () => Array<number>(n * 2).fill(0));
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        const v = m[y][x] * 4;
        next[y][x] = v;
        next[y][x + n] = v + 2;
        next[y + n][x] = v + 3;
        next[y + n][x + n] = v + 1;
      }
    m = next;
  }
  return m.map((row) => row.map((v) => (v + 0.5) / 64));
})();

/** Each dot's size, in CSS pixels. */
const DOT = 4;

/** How much of the glow's colors the gray dots keep, 0 to 1. */
const GLOW = 0.3;

type Rgb = [number, number, number];

function rgb(color: string): Rgb {
  const hex = color.trim().replace("#", "");
  const value = parseInt(hex.length === 3 ? hex.replace(/./g, "$&$&") : hex.slice(0, 6), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

/** The three glow colors at `t` (0 to 1) across the page, blended. */
function blend(colors: Rgb[], t: number): Rgb {
  const scaled = Math.min(Math.max(t, 0), 1) * (colors.length - 1);
  const i = Math.min(Math.floor(scaled), colors.length - 2);
  const f = scaled - i;
  return [0, 1, 2].map((c) => colors[i][c] + (colors[i + 1][c] - colors[i][c]) * f) as Rgb;
}

/** Dots along the bottom of the page, as gioahumada.cl's: gray, tinged with the colors of
 * PaperWrite's assistant glow, denser toward the bottom, drifting in slow waves. Still when the
 * person prefers less motion; paused while the tab is hidden. */
export function Backdrop() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const scheme = matchMedia("(prefers-color-scheme: dark)");
    let colors: Rgb[] = [];
    let gray: Rgb = [128, 128, 128];
    let width = 0;
    let height = 0;
    let noise = new Float32Array(0);
    let image = context.createImageData(1, 1);
    let frame = 0;

    const readColors = () => {
      const style = getComputedStyle(element);
      colors = ["--pw-glow-1", "--pw-glow-2", "--pw-glow-3"].map((name) =>
        rgb(style.getPropertyValue(name) || "#888888"),
      );
      gray = rgb(style.getPropertyValue("--pw-text-faint") || "#9e9ea6");
    };

    const draw = (now: number) => {
      const t = now / 1000;
      const data = image.data;
      for (let y = 0; y < height; y++) {
        // 0 at the top of the band, 1 at the bottom: dots gather toward the edge.
        const fade = Math.pow(y / height, 1.4);
        for (let x = 0; x < width; x++) {
          const wave =
            0.5 +
            0.25 * Math.sin(x * 0.07 + t * 0.6 + Math.sin(y * 0.1 - t * 0.4) * 1.5) +
            0.25 * Math.sin(y * 0.16 - t * 0.5 + x * 0.03);
          const value = fade * (0.3 + wave * 0.85);
          const threshold = BAYER[y & 7][x & 7] * 0.5 + noise[y * width + x] * 0.5;
          const color = blend(colors, x / width + 0.15 * Math.sin(t * 0.2 + y * 0.02));
          const i = (y * width + x) * 4;
          // Mostly gray, with a hint of the glow's colors.
          for (let c = 0; c < 3; c++) data[i + c] = gray[c] + (color[c] - gray[c]) * GLOW;
          data[i + 3] = value > threshold ? 255 : 0;
        }
      }
      context.putImageData(image, 0, 0);
    };

    const resize = () => {
      width = Math.max(1, Math.ceil(element.clientWidth / DOT));
      height = Math.max(1, Math.ceil(element.clientHeight / DOT));
      element.width = width;
      element.height = height;
      image = context.createImageData(width, height);
      noise = Float32Array.from({ length: width * height }, () => Math.random());
      draw(performance.now());
    };

    const loop = (now: number) => {
      if (!document.hidden) draw(now);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (reduced.matches) draw(0);
      else frame = requestAnimationFrame(loop);
    };

    const recolor = () => {
      readColors();
      draw(performance.now());
    };

    readColors();
    resize();
    start();
    window.addEventListener("resize", resize);
    reduced.addEventListener("change", start);
    scheme.addEventListener("change", recolor);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      reduced.removeEventListener("change", start);
      scheme.removeEventListener("change", recolor);
    };
  }, []);

  return <canvas ref={canvas} className="backdrop" aria-hidden />;
}
