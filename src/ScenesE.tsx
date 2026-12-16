import React from "react";
import {FONT, Star, clamp, easeOut, pop} from "./shared";
import {Chip, V} from "./Parts";

type P = {frame: number};

// Palet video bawah laut: biru laut, tosca, krem, oranye
export const O = {
  deep: "#0E4F73",
  sea: "#1B8FB5",
  sea2: "#7FD1E6",
  foam: "#E3F7FB",
  teal: "#2EC4B6",
  sand: "#F3D9A4",
  orange: "#FF8A3D",
  orange2: "#E56A1C",
  ink: "#2B2D42",
  cream: "#FFF6E5",
  pink: "#FF8FA3",
  yellow: "#FFC93C",
  glass: "#CFF3FA",
};

export const lim = (v: number, a: number, b: number) =>
  Math.max(a, Math.min(b, v));

export const grow = (cx: number, cy: number, s: number) =>
  `translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`;

export const arcP = (
  cx: number,
  cy: number,
  r: number,
  a0: number,
  a1: number
) =>
  `M ${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)} A ${r} ${r} 0 0 1 ${
    cx + r * Math.cos(a1)
  } ${cy + r * Math.sin(a1)}`;

// Garis gelombang air (geser dengan translate untuk menganimasikan)
export const waveD = (y: number) => {
  let d = `M -120 ${y}`;
  for (let i = 0; i < 10; i++) d += " q 30 -12 60 0 t 60 0";
  return d;
};

// Gelembung naik
export const Bubbles: React.FC<{
  frame: number;
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  n?: number;
  op?: number;
}> = ({frame, x0, x1, y0, y1, n = 10, op = 1}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const per = 80 + ((i * 29) % 50);
      const t = ((frame + i * 37) % per) / per;
      const x = x0 + ((i * 131) % Math.max(1, x1 - x0)) + Math.sin(frame / 12 + i) * 10;
      const y = y0 - (y0 - y1) * t;
      const r = 6 + (i % 4) * 3;
      return (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={r}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={3}
          opacity={Math.sin(t * Math.PI) * 0.85 * op}
        />
      );
    })}
  </g>
);

// Ikan kecil (menghadap kanan jika dir = 1)
export const Fish: React.FC<{
  x: number;
  y: number;
  s?: number;
  dir?: number;
  c?: string;
  f: number;
  ph?: number;
}> = ({x, y, s = 1, dir = 1, c = O.orange, f, ph = 0}) => {
  const wag = Math.sin(f / 3 + ph) * 10;
  return (
    <g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`}>
      <path
        d={`M -34 0 L -62 ${-18 + wag} L -62 ${18 + wag} Z`}
        fill={c}
        stroke={O.ink}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <ellipse cx={0} cy={0} rx={40} ry={24} fill={c} stroke={O.ink} strokeWidth={5} />
      <path
        d="M -6 -22 Q 6 -4 -6 22"
        stroke="#FFFFFF"
        strokeOpacity={0.7}
        strokeWidth={6}
        fill="none"
        strokeLinecap="round"
      />
      <circle cx={24} cy={-5} r={6} fill="#FFFFFF" stroke={O.ink} strokeWidth={3} />
      <circle cx={26} cy={-5} r={2.5} fill={O.ink} />
    </g>
  );
};

// Ikan pari: hidung menghadap kanan jika rot = 90
export const Ray: React.FC<{
  x: number;
  y: number;
  s?: number;
  f: number;
  rot?: number;
}> = ({x, y, s = 1, f, rot = 90}) => {
  const fl = Math.sin(f / 5) * 26;
  const d = `M 0 -58 Q -70 ${-62 - fl} -124 ${-10 - fl * 1.2} Q -70 ${
    40 - fl * 0.4
  } 0 56 Q 70 ${40 - fl * 0.4} 124 ${-10 - fl * 1.2} Q 70 ${-62 - fl} 0 -58 Z`;
  const tail = `M 0 54 Q ${14 + Math.sin(f / 6) * 12} 110 -6 170`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d={tail} stroke={O.ink} strokeWidth={16} fill="none" strokeLinecap="round" />
      <path d={tail} stroke="#8FA8D4" strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d={d} fill="#8FA8D4" stroke={O.ink} strokeWidth={6} strokeLinejoin="round" />
      <path
        d={`M -40 -20 Q 0 ${-6 - fl * 0.3} 40 -20`}
        stroke="#FFFFFF"
        strokeOpacity={0.6}
        strokeWidth={7}
        fill="none"
        strokeLinecap="round"
      />
      <circle cx={-16} cy={-38} r={5} fill={O.ink} />
      <circle cx={16} cy={-38} r={5} fill={O.ink} />
    </g>
  );
};

// Terumbu karang (pangkal di x, y)
export const Coral: React.FC<{
  x: number;
  y: number;
  kind: number;
  c: string;
  s: number;
  f: number;
  ph?: number;
}> = ({x, y, kind, c, s, f, ph = 0}) => {
  if (s <= 0.01) return null;
  const sway = Math.sin(f / 18 + ph) * 3;
  const hs = [70, 100, 60];
  return (
    <g transform={`translate(${x} ${y}) rotate(${sway}) scale(${s})`}>
      {kind === 0 ? (
        <path
          d="M 0 0 L 0 -90 M 0 -48 L -32 -92 M 0 -62 L 32 -104 M -32 -92 L -38 -118 M 32 -104 L 40 -128"
          stroke={c}
          strokeWidth={16}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : kind === 1 ? (
        <g>
          <path
            d="M -56 0 A 56 56 0 0 1 56 0 Z"
            fill={c}
            stroke={O.ink}
            strokeWidth={5}
            strokeLinejoin="round"
          />
          <path
            d="M -30 -14 Q -10 -40 10 -20 M 6 -34 Q 24 -48 34 -26"
            stroke="#FFFFFF"
            strokeOpacity={0.6}
            strokeWidth={6}
            fill="none"
            strokeLinecap="round"
          />
        </g>
      ) : (
        <g>
          {[-26, 0, 26].map((dx, i) => (
            <rect
              key={i}
              x={dx - 11}
              y={-hs[i]}
              width={22}
              height={hs[i]}
              rx={11}
              fill={c}
              stroke={O.ink}
              strokeWidth={4}
            />
          ))}
        </g>
      )}
    </g>
  );
};

export const CheckBadge: React.FC<{x: number; y: number; s: number}> = ({
  x,
  y,
  s,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={46} fill={V.green} stroke={O.ink} strokeWidth={6} />
    <path
      d="M -22 2 L -6 18 L 24 -16"
      stroke="#FFFFFF"
      strokeWidth={12}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </g>
);

// ---------------------------------------------------------------
// Adegan 1 (HOOK): ikan pari berenang di atas pasangan yang makan
// ---------------------------------------------------------------
const Person: React.FC<{
  x: number;
  skin: string;
  shirt: string;
  hair: string;
  look: number;
  f: number;
  ph: number;
}> = ({x, skin, shirt, hair, look, f, ph}) => {
  const bob = Math.sin(f / 10 + ph) * 3;
  const px = look * 3.2;
  return (
    <g transform={`translate(${x} ${bob})`}>
      <rect x={-58} y={600} width={116} height={200} rx={52} fill={shirt} stroke={O.ink} strokeWidth={6} />
      <g transform={`rotate(${-look * 7} 0 560)`}>
        <circle cx={0} cy={540} r={54} fill={skin} stroke={O.ink} strokeWidth={6} />
        <path
          d="M -54 536 A 54 54 0 0 1 54 536 Q 24 500 -54 536 Z"
          fill={hair}
          stroke={O.ink}
          strokeWidth={5}
          strokeLinejoin="round"
        />
        {[-20, 20].map((ex) => (
          <g key={ex}>
            <circle cx={ex} cy={546} r={12} fill="#FFFFFF" stroke={O.ink} strokeWidth={3} />
            <circle cx={ex + px} cy={542} r={5.5} fill={O.ink} />
          </g>
        ))}
        <ellipse cx={0} cy={584} rx={9} ry={10} fill={O.ink} />
      </g>
    </g>
  );
};

export const SceneDine: React.FC<P> = ({frame}) => {
  const f = frame;
  const panel = pop(f, 0, 16);
  const rayX = -150 + 700 * easeOut(clamp(f, 0, 135)) + Math.max(0, f - 135) * 0.6;
  const rayY = 250 + Math.sin(f / 14) * 14;
  const lookL = lim((rayX - 380) / 260, -1, 1);
  const lookR = lim((rayX - 700) / 260, -1, 1);
  const domeP = clamp(f, 200, 236);
  const flame = 14 + Math.sin(f / 3) * 3;
  const stars = f > 130;
  return (
    <svg width={1080} height={880} viewBox="0 0 1080 880">
      <defs>
        <linearGradient id="dn-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={O.sea2} />
          <stop offset="1" stopColor={O.sea} />
        </linearGradient>
        <clipPath id="dn-clip">
          <rect x={60} y={30} width={960} height={820} rx={44} />
        </clipPath>
      </defs>
      <g transform={grow(540, 440, panel)}>
        <g clipPath="url(#dn-clip)">
          <rect x={60} y={30} width={960} height={820} fill="url(#dn-sea)" />
          {[0, 1, 2, 3].map((i) => {
            const x = 200 + i * 220;
            return (
              <path
                key={i}
                d={`M ${x} 30 L ${x + 60} 30 L ${x + 160} 850 L ${x - 60} 850 Z`}
                fill="#FFFFFF"
                opacity={0.12}
                transform={`rotate(${Math.sin(f / 40 + i) * 2} ${x} 30)`}
              />
            );
          })}
          <Bubbles frame={f} x0={120} x1={960} y0={820} y1={80} n={12} />

          <Ray x={rayX} y={rayY} s={0.9} f={f} />

          <path
            d="M 60 770 Q 300 745 540 770 T 1020 770 L 1020 850 L 60 850 Z"
            fill={O.sand}
            stroke={O.ink}
            strokeWidth={5}
          />

          <Person x={380} skin={V.skin} shirt={O.orange} hair="#5B3A29" look={lookL} f={f} ph={0} />
          <Person x={700} skin="#E8B48A" shirt={O.teal} hair={O.ink} look={lookR} f={f} ph={2} />

          <rect x={260} y={740} width={560} height={24} rx={12} fill={O.cream} stroke={O.ink} strokeWidth={6} />
          <rect x={518} y={764} width={44} height={8} fill={O.ink} />
          <ellipse cx={400} cy={738} rx={56} ry={12} fill="#FFFFFF" stroke={O.ink} strokeWidth={4} />
          <ellipse cx={680} cy={738} rx={56} ry={12} fill="#FFFFFF" stroke={O.ink} strokeWidth={4} />
          <circle cx={400} cy={730} r={14} fill={O.orange2} stroke={O.ink} strokeWidth={3} />
          <circle cx={680} cy={730} r={14} fill={O.yellow} stroke={O.ink} strokeWidth={3} />
          <circle cx={540} cy={700} r={46} fill={O.yellow} opacity={0.3} />
          <rect x={531} y={704} width={18} height={36} rx={5} fill="#FFFFFF" stroke={O.ink} strokeWidth={4} />
          <ellipse cx={540} cy={694} rx={8} ry={flame} fill={O.orange} />

          {domeP > 0 ? (
            <g>
              <path d="M 190 790 A 350 380 0 0 1 890 790 Z" fill="#FFFFFF" opacity={domeP * 0.14} />
              <path
                d="M 190 790 A 350 380 0 0 1 890 790"
                stroke="#FFFFFF"
                strokeWidth={12}
                fill="none"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - domeP}
              />
            </g>
          ) : null}

          {stars ? (
            <>
              <Star x={rayX - 110} y={rayY - 90} s={pop(f, 130, 12)} rot={f * 3} />
              <Star x={rayX + 130} y={rayY + 70} s={pop(f, 138, 12)} rot={-f * 3} />
            </>
          ) : null}
        </g>
        <rect x={60} y={30} width={960} height={820} rx={44} fill="none" stroke={O.ink} strokeWidth={8} />
      </g>

      <Chip x={540} y={100} text="Ikan pari" frame={f} start={88} end={160} size={44} bg={O.deep} />
      <Chip x={540} y={100} text="Tanpa baju selam" frame={f} start={172} end={204} size={44} bg={O.deep} />
      <Chip x={540} y={100} text="Tetap kering!" frame={f} start={208} size={48} bg={O.orange2} />
    </svg>
  );
};

// ---------------------------------------------------------------
// Adegan 2: peta Maladewa lalu penampang laut, kapsul turun 5 meter
// ---------------------------------------------------------------
const atoll = (i: number) => {
  const t = i / 10;
  return {x: 520 - 50 * t + Math.sin(t * 6) * 12, y: 380 + 380 * t};
};

export const SceneWhere: React.FC<P> = ({frame}) => {
  const f = frame;
  const PIN = atoll(6);
  const zoomA = 1 + 3 * easeOut(clamp(f, 84, 116));
  const aOp = 1 - clamp(f, 98, 116);
  const bOp = clamp(f, 104, 120);
  const drop = easeOut(clamp(f, 40, 58));
  const ripple = clamp(f, 58, 86);
  const e = easeOut(clamp(f, 140, 190));
  const capY = 250 + 270 * e;
  const depth = Math.round(5 * e);
  const arrive = clamp(f, 190, 216);
  const shift = (f * 0.8) % 120;
  const wavesA = [
    [140, 430],
    [700, 300],
    [780, 560],
    [150, 700],
    [700, 770],
    [330, 820],
  ];
  return (
    <svg width={1080} height={880} viewBox="0 0 1080 880">
      <defs>
        <linearGradient id="wh-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={O.sea2} />
          <stop offset="1" stopColor={O.sea} />
        </linearGradient>
        <clipPath id="wh-clip">
          <rect x={60} y={30} width={960} height={820} rx={44} />
        </clipPath>
      </defs>
      <g clipPath="url(#wh-clip)">
        <rect x={60} y={30} width={960} height={820} fill="#BDE8F2" />

        {/* fase A: peta */}
        <g opacity={aOp}>
          <g transform={`translate(${PIN.x} ${PIN.y}) scale(${zoomA}) translate(${-PIN.x} ${-PIN.y})`}>
            <path
              d="M 60 30 L 520 30 Q 470 120 430 200 Q 400 260 380 300 Q 330 220 280 160 Q 200 120 60 120 Z"
              fill={O.sand}
              stroke={O.ink}
              strokeWidth={5}
              strokeLinejoin="round"
            />
            <ellipse cx={470} cy={330} rx={26} ry={36} fill={O.sand} stroke={O.ink} strokeWidth={5} />
            {wavesA.map((w, i) => (
              <path
                key={i}
                d={`M ${w[0] + Math.sin(f / 20 + i) * 12} ${w[1]} q 20 -14 40 0 t 40 0`}
                stroke="#FFFFFF"
                strokeWidth={6}
                strokeOpacity={0.75}
                fill="none"
                strokeLinecap="round"
              />
            ))}
            {Array.from({length: 11}, (_, i) => {
              const a = atoll(i);
              return (
                <ellipse
                  key={i}
                  cx={a.x}
                  cy={a.y}
                  rx={15}
                  ry={24}
                  fill={O.sand}
                  stroke={O.ink}
                  strokeWidth={4}
                  transform={grow(a.x, a.y, pop(f, 8 + i * 3, 10))}
                />
              );
            })}
            {f >= 40 ? (
              <g transform={`translate(${PIN.x} ${PIN.y - (1 - drop) * 420})`}>
                <path
                  d="M 0 0 C -30 -40 -26 -80 0 -84 C 26 -80 30 -40 0 0 Z"
                  fill={V.red}
                  stroke="#FFFFFF"
                  strokeWidth={5}
                  strokeLinejoin="round"
                />
                <circle cx={0} cy={-56} r={10} fill="#FFFFFF" />
              </g>
            ) : null}
            {ripple > 0 && ripple < 1 ? (
              <circle
                cx={PIN.x}
                cy={PIN.y}
                r={14 + 70 * ripple}
                fill="none"
                stroke={O.orange}
                strokeWidth={8 * (1 - ripple)}
                opacity={1 - ripple}
              />
            ) : null}
          </g>
        </g>

        {/* fase B: penampang laut */}
        <g opacity={bOp}>
          <rect x={60} y={30} width={960} height={220} fill="#DFF3F8" />
          <rect x={60} y={250} width={960} height={600} fill="url(#wh-sea)" />
          <path d="M 110 254 Q 220 170 360 254 Z" fill={O.sand} stroke={O.ink} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 232 200 Q 242 150 218 112" stroke="#9C6B3F" strokeWidth={14} fill="none" strokeLinecap="round" />
          {[
            "M 218 112 Q 170 90 140 120",
            "M 218 112 Q 190 70 150 70",
            "M 218 112 Q 262 82 300 106",
            "M 218 112 Q 240 64 280 60",
          ].map((d, i) => (
            <path key={i} d={d} stroke={V.green2} strokeWidth={12} fill="none" strokeLinecap="round" />
          ))}
          <g transform={`translate(${shift} 0)`}>
            <path d={waveD(250)} stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" />
          </g>
          <Bubbles frame={f} x0={120} x1={800} y0={820} y1={280} n={9} op={0.8} />
          <Fish x={((f * 2.2) % 1300) - 150} y={730} s={0.9} f={f} />

          {/* penggaris kedalaman */}
          <line x1={920} y1={250} x2={920} y2={628} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" />
          {Array.from({length: 8}, (_, k) => (
            <line key={k} x1={896} y1={250 + 54 * k} x2={920} y2={250 + 54 * k} stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" />
          ))}
          <line x1={650} y1={capY} x2={760} y2={capY} stroke="#FFFFFF" strokeWidth={4} strokeDasharray="10 10" />
          <g transform={`translate(820 ${capY})`}>
            <rect x={-62} y={-28} width={124} height={56} rx={28} fill={O.ink} stroke="#FFFFFF" strokeWidth={4} />
            <text x={0} y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#FFFFFF">
              {depth} m
            </text>
          </g>

          {arrive > 0 && arrive < 1 ? (
            <circle cx={540} cy={520} r={70 + 150 * arrive} fill="none" stroke={O.orange} strokeWidth={12 * (1 - arrive)} opacity={1 - arrive} />
          ) : null}

          {/* kapsul restoran */}
          <g transform={`translate(540 ${capY})`}>
            <rect x={-110} y={-46} width={220} height={92} rx={46} fill="#FFF1D6" stroke={O.ink} strokeWidth={6} />
            {[-60, 0, 60].map((x) => (
              <ellipse key={x} cx={x} cy={-6} rx={18} ry={16} fill={O.glass} stroke={O.ink} strokeWidth={4} />
            ))}
            <rect x={-84} y={20} width={168} height={8} rx={4} fill={O.orange} />
          </g>
          {f > 150 && f < 200 ? (
            <Bubbles frame={f} x0={470} x1={610} y0={capY - 40} y1={capY - 140} n={5} />
          ) : null}
        </g>
      </g>
      <rect x={60} y={30} width={960} height={820} rx={44} fill="none" stroke={O.ink} strokeWidth={8} />

      <Chip x={760} y={640} text="Rangali Island" frame={f} start={22} end={96} size={40} bg={V.green2} />
      <Chip x={290} y={600} text="Maladewa" frame={f} start={70} end={110} size={46} bg={O.deep} />
      <Chip x={540} y={150} text="Ithaa" frame={f} start={124} size={60} bg={O.orange2} />
      <Chip x={540} y={800} text="Samudra Hindia" frame={f} start={192} size={42} bg={O.deep} />
    </svg>
  );
};

// ---------------------------------------------------------------
// Adegan 3: kubah akrilik dirakit, menahan tekanan, dikelilingi karang
// ---------------------------------------------------------------
export const SceneDome: React.FC<P> = ({frame}) => {
  const f = frame;
  const press = clamp(f, 108, 118) * (1 - clamp(f, 150, 162));
  const sweepA = Math.PI + (((f - 100) * 0.035) % 1) * (Math.PI - 0.2);
  const vib = 1 + 0.012 * Math.sin(f / 2.2) * clamp(f, 108, 118) * (1 - clamp(f, 140, 150));
  const corals = [
    {x: 120, k: 0, c: O.orange},
    {x: 215, k: 1, c: O.pink},
    {x: 305, k: 2, c: O.yellow},
    {x: 790, k: 2, c: O.teal},
    {x: 880, k: 0, c: O.pink},
    {x: 965, k: 1, c: O.orange},
  ];
  return (
    <svg width={1080} height={880} viewBox="0 0 1080 880">
      <defs>
        <linearGradient id="dm-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={O.sea2} />
          <stop offset="1" stopColor={O.sea} />
        </linearGradient>
        <clipPath id="dm-clip">
          <rect x={60} y={30} width={960} height={820} rx={44} />
        </clipPath>
      </defs>
      <g clipPath="url(#dm-clip)">
        <rect x={60} y={30} width={960} height={820} fill="url(#dm-sea)" />
        {[0, 1, 2].map((i) => {
          const x = 260 + i * 260;
          return (
            <path
              key={i}
              d={`M ${x} 30 L ${x + 60} 30 L ${x + 150} 850 L ${x - 60} 850 Z`}
              fill="#FFFFFF"
              opacity={0.1}
              transform={`rotate(${Math.sin(f / 40 + i) * 2} ${x} 30)`}
            />
          );
        })}
        <Bubbles frame={f} x0={100} x1={980} y0={820} y1={80} n={10} op={0.8} />
        <Fish x={((f * 2.6) % 1300) - 150} y={200} s={0.8} c={O.yellow} f={f} />
        <Fish x={1230 - ((f * 1.8) % 1300)} y={330} s={0.7} dir={-1} c={O.pink} f={f} ph={2} />

        <path
          d="M 60 660 Q 300 640 540 660 T 1020 660 L 1020 850 L 60 850 Z"
          fill={O.sand}
          stroke={O.ink}
          strokeWidth={5}
        />
        {corals.map((c, i) => (
          <Coral
            key={i}
            x={c.x}
            y={690}
            kind={c.k}
            c={c.c}
            s={pop(f, 152 + i * 6, 14) * 1.15}
            f={f}
            ph={i}
          />
        ))}

        {/* kubah */}
        <g transform={grow(540, 520, vib)}>
          <path
            d="M 290 520 A 250 250 0 0 1 790 520 L 790 650 L 290 650 Z"
            fill="#FFF1D6"
            opacity={clamp(f, 90, 110)}
          />
          {f > 90 ? (
            <g opacity={clamp(f, 90, 110)}>
              <rect x={450} y={600} width={180} height={14} rx={7} fill={O.orange} stroke={O.ink} strokeWidth={4} />
              <rect x={532} y={614} width={16} height={36} fill={O.ink} />
              <line x1={540} y1={290} x2={540} y2={350} stroke={O.ink} strokeWidth={5} />
              <circle cx={540} cy={366} r={20 + Math.sin(f / 6) * 2} fill={O.yellow} stroke={O.ink} strokeWidth={5} />
            </g>
          ) : null}
          {[290, 790].map((x, i) => {
            const p = i === 0 ? clamp(f, 14, 28) : clamp(f, 70, 90);
            return (
              <g key={x}>
                <line x1={x} y1={520} x2={x} y2={650} stroke={O.ink} strokeWidth={34} strokeLinecap="butt" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
                <line x1={x} y1={520} x2={x} y2={650} stroke={O.glass} strokeWidth={22} strokeLinecap="butt" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
              </g>
            );
          })}
          {Array.from({length: 8}, (_, i) => {
            const a0 = Math.PI + (i * Math.PI) / 8;
            const a1 = a0 + Math.PI / 8 + 0.02;
            const p = clamp(f, 24 + i * 8, 34 + i * 8);
            const d = arcP(540, 520, 250, a0, a1);
            return (
              <g key={i}>
                <path d={d} stroke={O.ink} strokeWidth={34} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
                <path d={d} stroke={O.glass} strokeWidth={22} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
              </g>
            );
          })}
          {f > 100 ? (
            <path d={arcP(540, 520, 250, sweepA, sweepA + 0.2)} stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.85} />
          ) : null}
        </g>

        {/* panah tekanan air */}
        {Array.from({length: 6}, (_, k) => {
          const a = Math.PI + ((k + 0.5) * Math.PI) / 6;
          const ph = (f * 0.04 + k * 0.17) % 1;
          const r = 394 - 110 * ph;
          const deg = ((a + Math.PI) * 180) / Math.PI;
          return (
            <g
              key={k}
              transform={`translate(${540 + r * Math.cos(a)} ${520 + r * Math.sin(a)}) rotate(${deg})`}
              opacity={press * (0.35 + 0.65 * Math.sin(ph * Math.PI))}
            >
              <path d="M -46 0 L 0 0 M -18 -16 L 0 0 L -18 16" stroke={O.deep} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        })}
        {f >= 138 ? <CheckBadge x={540} y={470} s={pop(f, 138, 14)} /> : null}
      </g>
      <rect x={60} y={30} width={960} height={820} rx={44} fill="none" stroke={O.ink} strokeWidth={8} />

      <Chip x={540} y={82} text="Akrilik transparan" frame={f} start={40} end={100} size={42} bg={O.deep} />
      <Chip x={540} y={82} text="Tahan tekanan air" frame={f} start={108} end={148} size={42} bg={O.orange2} />
      <Chip x={540} y={82} text="Terumbu karang" frame={f} start={152} size={42} bg={V.green2} />
    </svg>
  );
};
