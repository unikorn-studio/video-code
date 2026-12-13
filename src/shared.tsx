import React from "react";
import {interpolate} from "remotion";

export const C = {
  coral: "#FF6B6B",
  teal: "#2EC4B6",
  yellow: "#FFC93C",
  blue: "#3D5AFE",
  purple: "#9B5DE5",
  dark: "#2B2D42",
  cream: "#FFF4E0",
};

export const FONT = "Arial, Helvetica, sans-serif";

export const clamp = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export const pop = (f: number, start: number, d = 14) => {
  const t = clamp(f, start, start + d);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

export const pulse = (f: number, start: number, d = 16) => {
  const t = clamp(f, start, start + d);
  return 1 + 0.18 * Math.sin(t * Math.PI);
};

export const Spool: React.FC<{
  x: number;
  y: number;
  color: string;
  frame: number;
  id: string;
  scale?: number;
}> = ({x, y, color, frame, id, scale = 1}) => {
  const off = (frame * 3) % 40;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <clipPath id={`clip-${id}`}>
        <rect x={-45} y={-50} width={90} height={100} rx={10} />
      </clipPath>
      <rect x={-45} y={-50} width={90} height={100} rx={10} fill={color} />
      <g clipPath={`url(#clip-${id})`}>
        {[-1, 0, 1, 2, 3].map((i) => (
          <line
            key={i}
            x1={-60}
            y1={-100 + i * 40 + off}
            x2={60}
            y2={-60 + i * 40 + off}
            stroke="#FFFFFF"
            strokeOpacity={0.45}
            strokeWidth={8}
          />
        ))}
      </g>
      <rect x={-60} y={-64} width={120} height={18} rx={9} fill={C.dark} />
      <rect x={-60} y={46} width={120} height={18} rx={9} fill={C.dark} />
    </g>
  );
};

export const Star: React.FC<{
  x: number;
  y: number;
  s: number;
  rot: number;
}> = ({x, y, s, rot}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path
      d="M 0 -26 L 7 -7 L 26 0 L 7 7 L 0 26 L -7 7 L -26 0 L -7 -7 Z"
      fill={C.yellow}
      stroke={C.dark}
      strokeWidth={3}
      strokeLinejoin="round"
    />
  </g>
);
