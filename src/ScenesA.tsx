import React from "react";
import {C, clamp, easeOut, pop, pulse, Spool} from "./shared";

type P = {frame: number};

export const Scene1: React.FC<P> = ({frame}) => {
  const spools = [
    {x: 130, y: 130, c: C.coral, fx: -300, fy: -100, bend: 100},
    {x: 750, y: 130, c: C.teal, fx: 300, fy: -100, bend: 100},
    {x: 130, y: 430, c: C.yellow, fx: -300, fy: 100, bend: -100},
    {x: 750, y: 430, c: C.purple, fx: 300, fy: 100, bend: -100},
  ];
  const away = easeOut(clamp(frame, 8, 36)) - easeOut(clamp(frame, 44, 76));
  const bounce = 1 + (pulse(frame, 76, 16) - 1) * 0.3;
  return (
    <svg width={880} height={560} viewBox="0 0 880 560">
      {spools.map((s, i) => {
        const t = easeOut(clamp(frame, 78 + i * 4, 102 + i * 4));
        const th = clamp(frame, 96 + i * 5, 126 + i * 5);
        const cx = (s.x + 440) / 2;
        const cy = (s.y + 280) / 2 + s.bend;
        return (
          <g key={i}>
            <path
              d={`M ${s.x} ${s.y} Q ${cx} ${cy} 440 280`}
              stroke={s.c}
              strokeWidth={8}
              fill="none"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - th}
            />
            <Spool
              x={s.x + s.fx * (1 - t)}
              y={s.y + s.fy * (1 - t)}
              color={s.c}
              frame={frame}
              id={`s1-${i}`}
              scale={0.9}
            />
          </g>
        );
      })}
      <g transform={`translate(440 280) scale(${bounce}) translate(-440 -280)`}>
        {Array.from({length: 25}, (_, n) => {
          const r = Math.floor(n / 5);
          const c = n % 5;
          const gx = (c - 2) * 48;
          const gy = (r - 2) * 48;
          const a = n * 2.399;
          const sx = Math.cos(a) * (300 + (n % 5) * 20);
          const sy = Math.sin(a) * (200 + (n % 3) * 25);
          const x = 440 + gx + (sx - gx) * away;
          const y = 280 + gy + (sy - gy) * away;
          const rot = away * ((a * 57.3) % 180);
          const appear = pop(frame, n * 0.5, 10);
          const sxs = (1 + away * 2.4) * appear;
          const sys = (1 - away * 0.72) * appear;
          return (
            <g
              key={n}
              transform={`translate(${x} ${y}) rotate(${rot}) scale(${sxs} ${sys})`}
            >
              <rect
                x={-22}
                y={-22}
                width={44}
                height={44}
                rx={6}
                fill={(r + c) % 2 === 0 ? C.blue : C.coral}
              />
            </g>
          );
        })}
      </g>
    </svg>
  );
};

export const Scene2: React.FC<P> = ({frame}) => {
  const move = easeOut(clamp(frame, 0, 50));
  const fade = 1 - clamp(frame, 50, 66);
  const clusters = [
    {x: 70, y: 140},
    {x: 60, y: 300},
    {x: 90, y: 450},
  ];
  const blobs = [
    [0, 0, 26],
    [26, -10, 20],
    [-24, -8, 20],
    [6, 20, 20],
  ];
  const th = clamp(frame, 45, 115);
  const sc = clamp(frame, 60, 150, 0.7, 1.25);
  const fiberOp = clamp(frame, 0, 10) * (1 - clamp(frame, 60, 76));
  const threadPath = "M 485 280 Q 590 190 700 300";
  return (
    <svg width={880} height={560} viewBox="0 0 880 560">
      <rect x={300} y={385} width={190} height={40} rx={12} fill={C.dark} />
      <circle cx={390} cy={280} r={95} fill="#FFFFFF" stroke={C.dark} strokeWidth={8} />
      <g transform={`translate(390 280) rotate(${frame * 8})`}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line
            key={i}
            x1={0}
            y1={0}
            x2={0}
            y2={-85}
            stroke={C.coral}
            strokeWidth={10}
            strokeLinecap="round"
            transform={`rotate(${i * 60})`}
          />
        ))}
        <circle r={16} fill={C.dark} />
      </g>
      {clusters.map((c, i) => (
        <g
          key={i}
          opacity={fade}
          transform={`translate(${c.x + (300 - c.x) * move} ${
            c.y + (280 - c.y) * move
          })`}
        >
          {blobs.map((b, j) => (
            <circle
              key={j}
              cx={b[0]}
              cy={b[1]}
              r={b[2]}
              fill="#FFFFFF"
              stroke="#B8C4D6"
              strokeWidth={4}
            />
          ))}
        </g>
      ))}
      {Array.from({length: 12}, (_, j) => {
        const c = clusters[j % 3];
        const t = ((frame + j * 7) % 40) / 40;
        const x = c.x + (300 - c.x) * t;
        const y = c.y + (280 - c.y) * t;
        return (
          <line
            key={j}
            x1={x - 12}
            y1={y}
            x2={x + 12}
            y2={y}
            stroke="#B8C4D6"
            strokeWidth={5}
            strokeLinecap="round"
            opacity={fiberOp * Math.sin(t * Math.PI)}
            transform={`rotate(${j * 30} ${x} ${y})`}
          />
        );
      })}
      <path
        d={threadPath}
        stroke={C.teal}
        strokeWidth={8}
        fill="none"
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - th}
      />
      {th >= 1 ? (
        <path
          d={threadPath}
          stroke="#FFFFFF"
          strokeOpacity={0.6}
          strokeWidth={4}
          fill="none"
          strokeDasharray="8 16"
          strokeDashoffset={-frame * 2}
        />
      ) : null}
      <Spool x={700} y={300} color={C.teal} frame={frame} id="s2" scale={sc} />
    </svg>
  );
};

export const Scene3: React.FC<P> = ({frame}) => {
  const cols = [C.coral, C.teal, C.yellow, C.purple, C.blue];
  const xs = [0, 1, 2, 3, 4].flatMap((k) => [100 + 160 * k, 140 + 160 * k]);
  const combY = 190 + 130 * easeOut(clamp(frame, 55, 110));
  return (
    <svg width={880} height={560} viewBox="0 0 880 560">
      {[0, 1, 2, 3, 4].map((k) => (
        <Spool
          key={k}
          x={120 + k * 160}
          y={62}
          color={cols[k]}
          frame={frame}
          id={`s3-${k}`}
          scale={0.5 * pop(frame, k * 4)}
        />
      ))}
      {xs.map((x, j) => {
        const grow = clamp(frame, 8 + j * 3, 45 + j * 3);
        return (
          <g key={j}>
            <line
              x1={x}
              y1={100}
              x2={x}
              y2={100 + 370 * grow}
              stroke={cols[Math.floor(j / 2)]}
              strokeWidth={8}
              strokeLinecap="round"
            />
            {grow >= 1 ? (
              <line
                x1={x}
                y1={100}
                x2={x}
                y2={470}
                stroke="#FFFFFF"
                strokeOpacity={0.55}
                strokeWidth={4}
                strokeDasharray="12 28"
                strokeDashoffset={-frame * 3}
              />
            ) : null}
          </g>
        );
      })}
      <rect x={70} y={combY} width={740} height={14} rx={7} fill={C.dark} />
      {xs.map((x, j) => (
        <line
          key={j}
          x1={x}
          y1={combY - 12}
          x2={x}
          y2={combY + 26}
          stroke={C.dark}
          strokeWidth={5}
          strokeLinecap="round"
        />
      ))}
      <rect x={60} y={470} width={760} height={40} rx={20} fill={C.dark} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <rect
          key={i}
          x={70 + ((i * 80 + frame * 4) % 700)}
          y={484}
          width={18}
          height={12}
          rx={6}
          fill="#FFFFFF"
          fillOpacity={0.5}
        />
      ))}
    </svg>
  );
};
