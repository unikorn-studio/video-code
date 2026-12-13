import React from "react";
import {interpolateColors} from "remotion";
import {C, FONT, clamp, pop, pulse, Spool, Star} from "./shared";

type P = {frame: number};

export const Scene4: React.FC<P> = ({frame}) => {
  const COLS = 9;
  const ROWS = 11;
  const CW = 80;
  const CH = 30;
  const X0 = 80;
  const BOT = 485;
  const START = 12;
  const ROWF = 20;
  const k = frame - START;
  const r = k < 0 ? -1 : Math.floor(k / ROWF);
  const within = k < 0 ? 0 : clamp(k % ROWF, 0, ROWF - 5);
  const dir = r % 2 === 0 ? 1 : -1;
  const done = r < 0 ? 0 : Math.min(r + 1, ROWS);
  const cells: React.ReactNode[] = [];
  for (let row = 0; row < ROWS; row++) {
    for (let c = 0; c < COLS; c++) {
      const order = dir === 1 ? c : COLS - 1 - c;
      const visible = row < r || (row === r && order < within * COLS);
      if (!visible) continue;
      cells.push(
        <rect
          key={`${row}-${c}`}
          x={X0 + c * CW + 4}
          y={BOT - (row + 1) * CH + 2}
          width={CW - 8}
          height={CH - 4}
          rx={6}
          fill={(row + c) % 2 === 0 ? C.blue : C.coral}
        />
      );
    }
  }
  const showShuttle = r >= 0 && r < ROWS;
  const sx =
    dir === 1
      ? X0 + within * COLS * CW
      : X0 + COLS * CW - within * COLS * CW;
  const sy = BOT - (r + 1) * CH;
  const combY = BOT - done * CH - 14;
  const moving = within > 0 && within < 1;
  return (
    <svg width={880} height={560} viewBox="0 0 880 560">
      <defs>
        <filter id="glow4" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {Array.from({length: COLS}, (_, c) => (
        <line
          key={c}
          x1={X0 + CW / 2 + c * CW}
          y1={44}
          x2={X0 + CW / 2 + c * CW}
          y2={BOT + 15}
          stroke={C.blue}
          strokeWidth={8}
          strokeLinecap="round"
        />
      ))}
      {Array.from({length: COLS}, (_, c) => (
        <circle
          key={c}
          cx={X0 + CW / 2 + c * CW}
          cy={100 + 14 * Math.sin(frame / 4 + (c % 2) * Math.PI)}
          r={10}
          fill="#FFFFFF"
          stroke={C.dark}
          strokeWidth={4}
        />
      ))}
      {cells}
      <rect
        x={X0 - 10}
        y={combY}
        width={COLS * CW + 20}
        height={12}
        rx={6}
        fill={C.dark}
      />
      {showShuttle
        ? [1, 2, 3].map((t) => (
            <rect
              key={t}
              x={dir === 1 ? sx - 45 - t * 24 : sx - 45 + t * 24}
              y={sy + 1}
              width={90}
              height={28}
              rx={14}
              fill={C.yellow}
              opacity={moving ? 0.28 / t : 0}
            />
          ))
        : null}
      {showShuttle ? (
        <rect
          x={sx - 45}
          y={sy + 1}
          width={90}
          height={28}
          rx={14}
          fill={C.yellow}
          stroke={C.dark}
          strokeWidth={4}
          filter="url(#glow4)"
        />
      ) : null}
      <g
        opacity={clamp(frame, 66, 80)}
        transform={`translate(440 30) scale(${pulse(frame, 205)})`}
        fontFamily={FONT}
        fontWeight={900}
        fontSize={34}
      >
        <text x={0} y={0} textAnchor="middle" fill={C.blue}>
          LUNGSIN (memanjang)
        </text>
      </g>
      <g
        opacity={clamp(frame, 100, 114)}
        transform={`translate(440 542) scale(${pulse(frame, 232)})`}
        fontFamily={FONT}
        fontWeight={900}
        fontSize={34}
      >
        <text x={0} y={0} textAnchor="middle" fill={C.coral}>
          PAKAN (melintang)
        </text>
      </g>
    </svg>
  );
};

export const Scene5: React.FC<P> = ({frame}) => {
  const color = interpolateColors(
    frame,
    [0, 40, 80, 110],
    ["#CBD5E1", "#7DD3FC", "#C084FC", "#FF6B6B"]
  );
  const active = frame < 45 ? 0 : frame < 90 ? 1 : 2;
  const labels = ["CUCI", "WARNAI", "SELESAI"];
  const off = (frame * 3) % 60;
  const bubbleOpacity = 1 - clamp(frame, 50, 70);
  const sweepX = -250 + 1300 * clamp(frame, 98, 130);
  const sparkles = [
    {x: 120, y: 150},
    {x: 440, y: 130},
    {x: 770, y: 160},
    {x: 840, y: 390},
  ];
  return (
    <svg width={880} height={560} viewBox="0 0 880 560">
      <defs>
        <linearGradient id="sweep5" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity={0} />
          <stop offset="0.5" stopColor="#FFFFFF" stopOpacity={0.75} />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
        </linearGradient>
      </defs>
      <clipPath id="band5">
        <rect x={40} y={200} width={800} height={150} rx={20} />
      </clipPath>
      <rect x={40} y={200} width={800} height={150} rx={20} fill={color} />
      <g clipPath="url(#band5)">
        {Array.from({length: 18}, (_, i) => (
          <line
            key={i}
            x1={-100 + i * 60 - off}
            y1={360}
            x2={-40 + i * 60 - off}
            y2={190}
            stroke="#FFFFFF"
            strokeOpacity={0.35}
            strokeWidth={14}
          />
        ))}
        <g transform={`translate(${sweepX} 0) skewX(-20)`}>
          <rect x={0} y={190} width={160} height={180} fill="url(#sweep5)" />
        </g>
      </g>
      {[250, 630].map((cx, i) => (
        <g key={i} transform={`translate(${cx} 275) rotate(${frame * 6})`}>
          <circle r={58} fill={C.dark} />
          <line x1={0} y1={-44} x2={0} y2={44} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" />
          <line x1={-44} y1={0} x2={44} y2={0} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" />
        </g>
      ))}
      {Array.from({length: 8}, (_, i) => (
        <circle
          key={i}
          cx={80 + i * 100}
          cy={190 - ((frame * 2 + i * 37) % 130)}
          r={12 + (i % 3) * 6}
          fill="none"
          stroke="#38BDF8"
          strokeWidth={5}
          opacity={bubbleOpacity}
        />
      ))}
      <line x1={200} y1={462} x2={680} y2={462} stroke="#CBD5E1" strokeWidth={10} strokeLinecap="round" />
      <line
        x1={200}
        y1={462}
        x2={200 + 480 * clamp(frame, 20, 110)}
        y2={462}
        stroke={C.dark}
        strokeWidth={10}
        strokeLinecap="round"
      />
      {labels.map((t, i) => {
        const cx = 200 + i * 240;
        const ps = pop(frame, 4 + i * 6);
        return (
          <g key={i} transform={`translate(${cx} 462) scale(${ps})`}>
            <rect
              x={-100}
              y={-32}
              width={200}
              height={64}
              rx={32}
              fill={active === i ? C.dark : "#FFFFFF"}
              stroke={C.dark}
              strokeWidth={4}
            />
            <text
              x={0}
              y={11}
              textAnchor="middle"
              fontFamily={FONT}
              fontWeight={900}
              fontSize={32}
              fill={active === i ? "#FFFFFF" : C.dark}
            >
              {t}
            </text>
          </g>
        );
      })}
      {frame > 95
        ? sparkles.map((s, i) => (
            <Star
              key={i}
              x={s.x}
              y={s.y}
              s={pop(frame, 95 + i * 5)}
              rot={frame * 3}
            />
          ))
        : null}
    </svg>
  );
};

const TEE =
  "M -60 -80 L -25 -90 Q 0 -65 25 -90 L 60 -80 L 105 -30 L 75 0 L 55 -20 L 55 80 L -55 80 L -55 -20 L -75 0 L -105 -30 Z";

const Arrow: React.FC<{x: number; y: number; o: number; frame: number}> = ({
  x,
  y,
  o,
  frame,
}) => (
  <g transform={`translate(${x + 6 * Math.sin(frame / 4)} ${y})`} opacity={o}>
    <path
      d="M 0 0 L 40 0 M 26 -14 L 42 0 L 26 14"
      stroke={C.dark}
      strokeWidth={8}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </g>
);

export const Scene6: React.FC<P> = ({frame}) => {
  const sSpool = pop(frame, 0);
  const sCloth = pop(frame, 22);
  const sTee = pop(frame, 46);
  const sShirt = pop(frame, 58);
  const a1 = clamp(frame, 14, 24);
  const a2 = clamp(frame, 36, 46);
  const b = 1 + 0.03 * Math.sin(frame / 5) * clamp(frame, 70, 80);
  const bursts = [
    {s: 46, x: 520},
    {s: 58, x: 765},
  ];
  return (
    <svg width={880} height={560} viewBox="0 0 880 560">
      <g transform={`translate(440 300) scale(${b}) translate(-440 -300)`}>
        <Spool x={90} y={300} color={C.coral} frame={frame} id="s6" scale={0.9 * sSpool} />
        <Arrow x={150} y={300} o={a1} frame={frame} />
        <g transform={`translate(270 300) scale(${sCloth})`}>
          {Array.from({length: 9}, (_, n) => {
            const r = Math.floor(n / 3);
            const c = n % 3;
            return (
              <rect
                key={n}
                x={-57 + c * 38 + 2}
                y={-57 + r * 38 + 2}
                width={34}
                height={34}
                rx={5}
                fill={(r + c) % 2 === 0 ? C.blue : C.coral}
              />
            );
          })}
        </g>
        <Arrow x={338} y={300} o={a2} frame={frame} />
        <g transform={`translate(520 300) scale(${sTee * 0.95})`}>
          <path d={TEE} fill={C.coral} stroke={C.dark} strokeWidth={6} strokeLinejoin="round" />
        </g>
        <g transform={`translate(765 300) scale(${sShirt * 0.95})`}>
          <path d={TEE} fill={C.teal} stroke={C.dark} strokeWidth={6} strokeLinejoin="round" />
          <path d="M -25 -90 L 0 -55 L 25 -90 Z" fill="#FFFFFF" stroke={C.dark} strokeWidth={4} strokeLinejoin="round" />
          {[-20, 10, 40].map((y) => (
            <circle key={y} cx={0} cy={y} r={6} fill="#FFFFFF" />
          ))}
        </g>
      </g>
      {bursts.map((bu, i) => {
        const t = clamp(frame, bu.s, bu.s + 18);
        return t > 0 && t < 1 ? (
          <circle
            key={i}
            cx={bu.x}
            cy={300}
            r={50 + 130 * t}
            fill="none"
            stroke={C.yellow}
            strokeWidth={10 * (1 - t)}
            opacity={1 - t}
          />
        ) : null;
      })}
      {frame > 100 ? (
        <>
          <Star x={90} y={170} s={pop(frame, 100)} rot={frame * 3} />
          <Star x={430} y={150} s={pop(frame, 106)} rot={-frame * 3} />
          <Star x={850} y={160} s={pop(frame, 112)} rot={frame * 3} />
        </>
      ) : null}
    </svg>
  );
};
