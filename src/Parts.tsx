import React from "react";
import {FONT, clamp, pop} from "./shared";

// Palet video Velcro: hijau, oranye, krem (+ tinta gelap untuk garis tepi)
export const V = {
  green: "#2F8F5B",
  green2: "#1F5E3D",
  leaf: "#CDEBD6",
  orange: "#FF8A3D",
  orange2: "#E56A1C",
  cream: "#FFF6E5",
  ink: "#2B2D42",
  yellow: "#FFC93C",
  white: "#FFFFFF",
  skin: "#F6C9A0",
  fur: "#F2C48D",
  red: "#E5484D",
};

// Lingkaran "lensa mikroskop" yang dipakai bersama adegan 4 dan 5
export const VIEW = {cx: 540, cy: 440, r: 330};
export const BURR_R = 200;
export const BURR_ROT = 15;

export const Blobs: React.FC<{frame: number; x: number; y: number}> = ({
  frame,
  x,
  y,
}) => {
  const shapes = [
    {l: 80, t: 140, r: 150, d: 0.3, c: "rgba(255,255,255,0.65)"},
    {l: 850, t: 420, r: 210, d: 0.3, c: "rgba(205,235,214,0.55)"},
    {l: 160, t: 1500, r: 190, d: 0.3, c: "rgba(255,255,255,0.6)"},
    {l: 930, t: 1660, r: 120, d: 0.5, c: "rgba(255,138,61,0.14)"},
    {l: 70, t: 780, r: 38, d: 1.6, c: "rgba(47,143,91,0.18)"},
    {l: 990, t: 920, r: 34, d: 1.8, c: "rgba(255,138,61,0.25)"},
    {l: 100, t: 1330, r: 28, d: 1.5, c: "rgba(255,201,60,0.4)"},
    {l: 960, t: 250, r: 26, d: 1.4, c: "rgba(47,143,91,0.25)"},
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
              borderRadius: "50%",
              background: s.c,
              transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg)`,
            }}
          />
        );
      })}
    </div>
  );
};

// Label kapsul kecil di layar (muncul dengan efek pop)
export const Chip: React.FC<{
  x: number;
  y: number;
  text: string;
  frame: number;
  start: number;
  end?: number;
  bg?: string;
  fg?: string;
  size?: number;
  rot?: number;
}> = ({
  x,
  y,
  text,
  frame,
  start,
  end,
  bg = V.ink,
  fg = "#FFFFFF",
  size = 40,
  rot = 0,
}) => {
  const s = pop(frame, start, 14);
  const o = clamp(frame, start, start + 6) * (end ? 1 - clamp(frame, end, end + 8) : 1);
  if (o <= 0) return null;
  const w = text.length * size * 0.6 + size * 1.4;
  const h = size * 1.7;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={h / 2}
        fill={bg}
        stroke="#FFFFFF"
        strokeWidth={4}
      />
      <text
        x={0}
        y={size * 0.36}
        textAnchor="middle"
        fontFamily={FONT}
        fontWeight={900}
        fontSize={size}
        fill={fg}
      >
        {text}
      </text>
    </g>
  );
};

// Biji burdock: bola hijau dengan duri berujung kait oranye
export const Burr: React.FC<{
  x: number;
  y: number;
  r?: number;
  rot?: number;
  spikes?: number;
  sc?: number;
}> = ({x, y, r = 60, rot = 0, spikes = 16, sc = 1}) => {
  const items = Array.from({length: spikes}, (_, i) => i);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`}>
      {items.map((i) => (
        <g key={i} transform={`rotate(${(i * 360) / spikes})`}>
          <path
            d={`M 0 ${-r * 0.7} L 0 ${-r * 1.1} q ${r * 0.16} ${-r * 0.02} ${
              r * 0.15
            } ${r * 0.14}`}
            stroke={V.green2}
            strokeWidth={Math.max(2.5, r * 0.09)}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx={r * 0.15}
            cy={-r * 0.96}
            r={Math.max(1.8, r * 0.065)}
            fill={V.orange}
          />
        </g>
      ))}
      <circle
        r={r * 0.78}
        fill={V.green}
        stroke={V.green2}
        strokeWidth={Math.max(3, r * 0.07)}
      />
      <path
        d={`M ${-r * 0.45} ${-r * 0.25} A ${r * 0.5} ${r * 0.5} 0 0 1 ${
          -r * 0.1
        } ${-r * 0.52}`}
        stroke="#FFFFFF"
        strokeOpacity={0.45}
        strokeWidth={Math.max(2, r * 0.08)}
        fill="none"
        strokeLinecap="round"
      />
    </g>
  );
};

// Tangan sederhana yang mencubit; titik cubit di (x, y), lengan ke kanan
export const Hand: React.FC<{x: number; y: number; squeeze?: number}> = ({
  x,
  y,
  squeeze = 0,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect
      x={60}
      y={-46}
      width={560}
      height={92}
      rx={46}
      fill={V.skin}
      stroke={V.ink}
      strokeWidth={6}
    />
    <rect
      x={330}
      y={-64}
      width={420}
      height={128}
      rx={34}
      fill={V.green2}
      stroke={V.ink}
      strokeWidth={6}
    />
    <rect x={330} y={-64} width={30} height={128} rx={12} fill={V.leaf} opacity={0.55} />
    <g transform={`rotate(${22 - squeeze * 10} 70 -22)`}>
      <rect
        x={-8}
        y={-50}
        width={96}
        height={32}
        rx={16}
        fill={V.skin}
        stroke={V.ink}
        strokeWidth={6}
      />
    </g>
    <g transform={`rotate(${-22 + squeeze * 10} 70 22)`}>
      <rect
        x={-8}
        y={18}
        width={96}
        height={32}
        rx={16}
        fill={V.skin}
        stroke={V.ink}
        strokeWidth={6}
      />
    </g>
  </g>
);

// Satu kait berbentuk J (tongkat permen), pangkal di (x, y), menghadap ke atas
export const HookJ: React.FC<{
  x: number;
  y: number;
  len?: number;
  r?: number;
  color?: string;
  sw?: number;
  sc?: number;
}> = ({x, y, len = 46, r = 11, color = V.orange2, sw = 7, sc = 1}) => (
  <path
    d={`M 0 0 L 0 ${-len} A ${r} ${r} 0 0 1 ${2 * r} ${-len} L ${2 * r} ${
      -len + r * 1.3
    }`}
    transform={`translate(${x} ${y}) scale(${sc})`}
    stroke={color}
    strokeWidth={sw}
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
);

// Sepasang strip Velcro: bawah = sisi kait (oranye), atas = sisi simpul (hijau)
export const VelcroPair: React.FC<{
  cx: number;
  cy: number;
  w?: number;
  gap: number;
  lift?: number;
  shift?: number;
  hooks?: number;
  loops?: number;
  scale?: number;
  botDx?: number;
  topDx?: number;
  botOp?: number;
  topOp?: number;
  hookLen?: number;
  hookR?: number;
  loopDepth?: number;
  layered?: boolean;
  stretch?: number;
}> = ({
  cx,
  cy,
  w = 560,
  gap,
  lift = 0,
  shift = 0,
  hooks = 12,
  loops = 12,
  scale = 1,
  botDx = 0,
  topDx = 0,
  botOp = 1,
  topOp = 1,
  hookLen = 46,
  hookR = 11,
  loopDepth = 40,
  layered = false,
  stretch = 0,
}) => {
  const n = 12;
  const step = w / n;
  const sh = 64;
  const hy = gap / 2;
  const hookEls: React.ReactNode[] = [];
  const loopEls: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const kh = clamp(hooks - i, 0, 1);
    if (kh > 0) {
      hookEls.push(
        <HookJ
          key={i}
          x={-w / 2 + step * i + step * 0.3}
          y={hy}
          sc={kh}
          len={hookLen}
          r={hookR}
        />
      );
    }
    const kl = clamp(loops - i, 0, 1);
    if (kl > 0) {
      const lx = step * i + step * 0.3 + 11;
      const c = (step * i + step * 0.3 + 11) * Math.sin((lift * Math.PI) / 180);
      const ext =
        stretch > 0
          ? c < stretch
            ? c
            : Math.max(0, (stretch + 16 - c) / 16) * stretch
          : 0;
      const d = (loopDepth + ext) * kl;
      loopEls.push(
        <path
          key={i}
          d={`M ${lx - 19} 0 C ${lx - 19} ${d * 1.35} ${lx + 19} ${
            d * 1.35
          } ${lx + 19} 0`}
          stroke={V.green2}
          strokeWidth={7}
          fill="none"
          strokeLinecap="round"
        />
      );
    }
  }
  const topT = `translate(${-w / 2 + shift + topDx} ${-gap / 2}) rotate(${-lift})`;
  if (layered) {
    return (
      <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
        <g opacity={botOp} transform={`translate(${botDx} 0)`}>
          <rect x={-w / 2} y={hy} width={w} height={sh} rx={14} fill={V.orange} stroke={V.ink} strokeWidth={5} />
        </g>
        <g opacity={topOp} transform={topT}>
          <rect x={0} y={-sh} width={w} height={sh} rx={14} fill={V.green} stroke={V.ink} strokeWidth={5} />
          {loopEls}
        </g>
        <g opacity={botOp} transform={`translate(${botDx} 0)`}>
          {hookEls}
        </g>
      </g>
    );
  }
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <g opacity={botOp} transform={`translate(${botDx} 0)`}>
        <rect
          x={-w / 2}
          y={hy}
          width={w}
          height={sh}
          rx={14}
          fill={V.orange}
          stroke={V.ink}
          strokeWidth={5}
        />
        {hookEls}
      </g>
      <g
        opacity={topOp}
        transform={`translate(${-w / 2 + shift + topDx} ${-gap / 2}) rotate(${-lift})`}
      >
        <rect
          x={0}
          y={-sh}
          width={w}
          height={sh}
          rx={14}
          fill={V.green}
          stroke={V.ink}
          strokeWidth={5}
        />
        {loopEls}
      </g>
    </g>
  );
};

// ---------- Ikon benda sehari-hari (titik tengah di 0,0; ukuran sekitar 220) ----------

export const Shoe: React.FC = () => (
  <g>
    <rect x={-100} y={34} width={210} height={30} rx={15} fill="#FFFFFF" stroke={V.ink} strokeWidth={6} />
    <path
      d="M -96 34 L -96 -30 Q -96 -52 -72 -52 L -40 -52 Q -20 -10 40 -8 Q 104 -4 108 34 Z"
      fill={V.green}
      stroke={V.ink}
      strokeWidth={6}
      strokeLinejoin="round"
    />
    <path d="M 66 6 Q 98 8 104 30" stroke="#FFFFFF" strokeOpacity={0.55} strokeWidth={6} fill="none" strokeLinecap="round" />
    <g transform="rotate(-12 8 9)">
      <rect x={-34} y={-4} width={86} height={26} rx={8} fill={V.orange} stroke={V.ink} strokeWidth={5} />
      <line x1={-18} y1={9} x2={36} y2={9} stroke="#FFFFFF" strokeOpacity={0.7} strokeWidth={4} strokeDasharray="8 8" strokeLinecap="round" />
    </g>
  </g>
);

export const Jacket: React.FC = () => (
  <g>
    <path
      d="M -48 -88 L -20 -100 Q 0 -82 20 -100 L 48 -88 L 98 40 L 66 56 L 52 -4 L 52 96 L -52 96 L -52 -4 L -66 56 L -98 40 Z"
      fill={V.orange}
      stroke={V.ink}
      strokeWidth={6}
      strokeLinejoin="round"
    />
    <path d="M -20 -100 L 0 -66 L 20 -100" fill="#FFFFFF" stroke={V.ink} strokeWidth={5} strokeLinejoin="round" />
    <line x1={0} y1={-66} x2={0} y2={96} stroke={V.ink} strokeWidth={5} strokeDasharray="10 8" />
    <rect x={-42} y={26} width={34} height={26} rx={8} fill={V.green} stroke={V.ink} strokeWidth={5} />
    <rect x={8} y={26} width={34} height={26} rx={8} fill={V.green} stroke={V.ink} strokeWidth={5} />
  </g>
);

export const Bag: React.FC = () => (
  <g>
    <path d="M -26 -70 Q -26 -110 0 -110 Q 26 -110 26 -70" stroke={V.ink} strokeWidth={10} fill="none" strokeLinecap="round" />
    <rect x={-70} y={-72} width={140} height={168} rx={40} fill={V.green} stroke={V.ink} strokeWidth={6} />
    <rect x={-52} y={20} width={104} height={62} rx={20} fill={V.leaf} stroke={V.ink} strokeWidth={5} />
    <rect x={-58} y={-12} width={116} height={42} rx={16} fill={V.orange} stroke={V.ink} strokeWidth={5} />
    <line x1={-34} y1={9} x2={34} y2={9} stroke="#FFFFFF" strokeOpacity={0.7} strokeWidth={5} strokeDasharray="9 9" strokeLinecap="round" />
  </g>
);

export const Astro: React.FC = () => (
  <g>
    <rect x={-72} y={-18} width={144} height={110} rx={22} fill="#BFD9C6" stroke={V.ink} strokeWidth={6} />
    <rect x={-40} y={66} width={34} height={46} rx={14} fill="#FFFFFF" stroke={V.ink} strokeWidth={6} />
    <rect x={6} y={66} width={34} height={46} rx={14} fill="#FFFFFF" stroke={V.ink} strokeWidth={6} />
    <rect x={-42} y={100} width={38} height={18} rx={8} fill={V.orange} stroke={V.ink} strokeWidth={5} />
    <rect x={4} y={100} width={38} height={18} rx={8} fill={V.orange} stroke={V.ink} strokeWidth={5} />
    <rect x={-50} y={-26} width={100} height={106} rx={32} fill="#FFFFFF" stroke={V.ink} strokeWidth={6} />
    <g transform="rotate(24 -48 -6)">
      <rect x={-96} y={-18} width={52} height={26} rx={13} fill="#FFFFFF" stroke={V.ink} strokeWidth={6} />
    </g>
    <g transform="rotate(-24 48 -6)">
      <rect x={44} y={-18} width={52} height={26} rx={13} fill="#FFFFFF" stroke={V.ink} strokeWidth={6} />
    </g>
    <rect x={-24} y={-2} width={48} height={34} rx={8} fill={V.orange} stroke={V.ink} strokeWidth={5} />
    <line x1={-14} y1={15} x2={14} y2={15} stroke="#FFFFFF" strokeOpacity={0.75} strokeWidth={4} strokeDasharray="6 6" strokeLinecap="round" />
    <circle cx={0} cy={-62} r={52} fill="#FFFFFF" stroke={V.ink} strokeWidth={6} />
    <ellipse cx={6} cy={-62} rx={36} ry={30} fill={V.ink} />
    <ellipse cx={-6} cy={-72} rx={12} ry={7} fill="#FFFFFF" opacity={0.55} />
  </g>
);
