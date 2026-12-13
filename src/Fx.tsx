import React from "react";
import {Audio, Sequence, staticFile, useVideoConfig} from "remotion";
import {C, FONT, clamp, easeOut, pop} from "./shared";

export type Cam = {s: number; x: number; y: number; ox: number; oy: number};

export const camFor = (type: string, p: number): Cam => {
  const e = easeOut(clamp(p, 0, 1));
  const base: Cam = {s: 1, x: 0, y: 0, ox: 50, oy: 50};
  switch (type) {
    case "hook": {
      const k = easeOut(clamp(p, 0, 0.25));
      return {...base, s: 1 + 0.35 * (1 - k) + 0.05 * p};
    }
    case "zoomIn":
      return {...base, s: 1 + 0.12 * p};
    case "zoomOut":
      return {...base, s: 1.15 - 0.15 * e};
    case "panRight":
      return {...base, s: 1.1, x: -45 + 90 * p};
    case "panLeft":
      return {...base, s: 1.1, x: 45 - 90 * p};
    case "panDown":
      return {...base, s: 1.1, y: 45 - 90 * p};
    case "push":
      return {...base, s: 1 + 0.15 * e, oy: 75};
    default:
      return base;
  }
};

export const enterStyle = (
  type: string,
  f: number,
  T: number
): React.CSSProperties => {
  if (T <= 0 || f >= T) return {};
  const e = easeOut(clamp(f, 0, T));
  switch (type) {
    case "circle":
      return {clipPath: `circle(${e * 150}% at 50% 50%)`};
    case "wipe":
      return {clipPath: `inset(0 ${(1 - e) * 100}% 0 0)`};
    case "wipeDown":
      return {clipPath: `inset(0 0 ${(1 - e) * 100}% 0)`};
    case "whip":
      return {
        transform: `translateX(${(1 - e) * 1080}px)`,
        filter: `blur(${(1 - e) * 14}px)`,
      };
    case "zoom":
      return {transform: `scale(${1 + (1 - e) * 0.5})`, opacity: e};
    default:
      return {};
  }
};

export const BgShapes: React.FC<{frame: number; x: number; y: number}> = ({
  frame,
  x,
  y,
}) => {
  const shapes = [
    {l: 80, t: 120, r: 160, d: 0.3, c: "rgba(255,255,255,0.55)", k: "c"},
    {l: 760, t: 420, r: 220, d: 0.3, c: "rgba(255,255,255,0.45)", k: "c"},
    {l: 140, t: 1500, r: 190, d: 0.3, c: "rgba(255,255,255,0.5)", k: "c"},
    {l: 900, t: 1650, r: 120, d: 0.5, c: "rgba(255,107,107,0.14)", k: "c"},
    {l: 60, t: 760, r: 40, d: 1.6, c: "rgba(61,90,254,0.18)", k: "s"},
    {l: 980, t: 900, r: 34, d: 1.8, c: "rgba(46,196,182,0.25)", k: "s"},
    {l: 90, t: 1320, r: 30, d: 1.5, c: "rgba(255,201,60,0.4)", k: "c"},
    {l: 950, t: 240, r: 28, d: 1.4, c: "rgba(155,93,229,0.25)", k: "c"},
  ];
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 1080,
        height: 1920,
        overflow: "hidden",
      }}
    >
      {shapes.map((s, i) => {
        const dx = -x * s.d + Math.sin(frame / 40 + i) * 14 * s.d;
        const dy = -y * s.d + Math.cos(frame / 50 + i * 2) * 14 * s.d;
        const rot = frame * (i % 2 === 0 ? 0.4 : -0.4);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: s.l - s.r,
              top: s.t - s.r,
              width: s.r * 2,
              height: s.r * 2,
              borderRadius: s.k === "c" ? "50%" : s.r * 0.35,
              background: s.c,
              transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg)`,
            }}
          />
        );
      })}
    </div>
  );
};

export const KineticTitle: React.FC<{
  text: string;
  frame: number;
  start: number;
  size: number;
  hl?: string[];
}> = ({text, frame, start, size, hl = []}) => {
  const words = text.split(" ");
  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        top: 260,
        width: 880,
        textAlign: "center",
        fontFamily: FONT,
        fontWeight: 900,
        color: C.dark,
        fontSize: size,
        lineHeight: 1.15,
      }}
    >
      {words.map((w, i) => {
        const st = start + i * 4;
        const p = clamp(frame, st, st + 12);
        const s = pop(frame, st, 14);
        return (
          <React.Fragment key={i}>
            <span
              style={{
                display: "inline-block",
                opacity: p,
                transform: `translateY(${(1 - p) * 40}px) scale(${s})`,
                color: hl.includes(w) ? C.coral : C.dark,
              }}
            >
              {w}
            </span>{" "}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export type SfxData = {
  file: string;
  at: number;
  len: number;
  vol?: number;
  fin?: number;
  fout?: number;
  repeat?: number;
  every?: number;
};

const SfxOne: React.FC<{
  file: string;
  from: number;
  len: number;
  vol: number;
  fin: number;
  fout: number;
}> = ({file, from, len, vol, fin, fout}) => (
  <Sequence from={from} durationInFrames={len}>
    <Audio
      src={staticFile(file)}
      volume={(f) => {
        const a = fin > 0 ? Math.min(1, f / fin) : 1;
        const b = Math.max(0, Math.min(1, (len - f) / Math.max(1, fout)));
        return vol * a * b;
      }}
    />
  </Sequence>
);

export const SfxLayer: React.FC<{list: SfxData[]}> = ({list}) => {
  const {fps} = useVideoConfig();
  return (
    <>
      {list.flatMap((s, i) => {
        const n = s.repeat ?? 1;
        return Array.from({length: n}, (_, j) => (
          <SfxOne
            key={`${i}-${j}`}
            file={s.file}
            from={Math.round((s.at + j * (s.every ?? 0)) * fps)}
            len={Math.max(2, Math.round(s.len * fps))}
            vol={s.vol ?? 0.3}
            fin={Math.round((s.fin ?? 0) * fps)}
            fout={Math.round((s.fout ?? 0.25) * fps)}
          />
        ));
      })}
    </>
  );
};
