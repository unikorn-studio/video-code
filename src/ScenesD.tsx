import React from "react";
import {Spool, Star, clamp, easeOut, pop} from "./shared";
import {
  BURR_R,
  BURR_ROT,
  Astro,
  Bag,
  Burr,
  Chip,
  HookJ,
  Jacket,
  Shoe,
  V,
  VIEW,
  VelcroPair,
} from "./Parts";

type P = {frame: number};

const grow = (cx: number, cy: number, s: number) =>
  `translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`;

// ---------------------------------------------------------------
// Adegan 5: ujung biji punya kait kecil, nyangkut di serat kain / bulu
// (diawali tampilan lensa yang sama dengan akhir adegan 4)
// ---------------------------------------------------------------
export const SceneHooks: React.FC<P> = ({frame}) => {
  const f = frame;
  const u = easeOut(clamp(f, 10, 56));
  const zf = 3.4;
  const z = 1 + u * (zf - 1);
  const tx = u * (VIEW.cx - zf * 715);
  const ty = u * (VIEW.cy - zf * 345);
  const burrOp = 1 - clamp(f, 44, 62);
  const closeOp = clamp(f, 40, 60);

  const e1 = easeOut(clamp(f, 100, 136));
  const w1 = Math.sin(f * 0.45) * 7 * clamp(f, 138, 150);
  const m1x = 1000 - 352 * e1 + w1;
  const m1y = 428 + w1 * 0.5;
  const fiber1 = `M 1000 230 Q ${2 * m1x - 1000} ${2 * m1y - 440} 1000 650`;

  const e2 = easeOut(clamp(f, 140, 168));
  const w2 = Math.sin(f * 0.5) * 6 * clamp(f, 170, 182);
  const m2x = 150 + 205 * e2 + w2;
  const m2y = 548 + w2 * 0.5;
  const fiber2 = `M 150 360 Q ${2 * m2x - 150} ${2 * m2y - 540} 150 720`;

  const catchT = clamp(f, 134, 150);
  const catch2 = clamp(f, 166, 182);
  const stem = "M 250 700 C 340 650 430 570 500 480";
  const hook =
    "M 500 480 C 530 440 560 380 620 350 C 690 318 760 360 758 430 C 756 480 716 505 676 492";

  return (
    <svg width={1080} height={880} viewBox="0 0 1080 880">
      <clipPath id="hk-view">
        <circle cx={VIEW.cx} cy={VIEW.cy} r={VIEW.r} />
      </clipPath>
      <circle cx={VIEW.cx} cy={VIEW.cy} r={VIEW.r} fill="#FFFDF6" />
      <g clipPath="url(#hk-view)">
        <g opacity={burrOp} transform={`translate(${tx} ${ty}) scale(${z})`}>
          <Burr x={VIEW.cx} y={VIEW.cy} r={BURR_R} spikes={18} rot={BURR_ROT} />
        </g>

        <g opacity={closeOp}>
          <path d={stem} stroke={V.ink} strokeWidth={64} fill="none" strokeLinecap="round" />
          <path d={stem} stroke={V.green} strokeWidth={46} fill="none" strokeLinecap="round" />
          <g transform="translate(382 605) rotate(-41)">
            <HookJ x={0} y={0} len={62} r={18} color={V.ink} sw={26} />
            <HookJ x={0} y={0} len={62} r={18} color={V.orange2} sw={15} />
          </g>
          <path d={hook} stroke={V.ink} strokeWidth={64} fill="none" strokeLinecap="round" />
          <path d={hook} stroke={V.orange} strokeWidth={46} fill="none" strokeLinecap="round" />
          <path d="M 560 400 C 590 366 630 352 664 352" stroke="#FFFFFF" strokeOpacity={0.5} strokeWidth={9} fill="none" strokeLinecap="round" />
          <circle
            cx={660}
            cy={425}
            r={136}
            fill="none"
            stroke={V.orange2}
            strokeWidth={7}
            strokeDasharray="20 16"
            strokeLinecap="round"
            opacity={clamp(f, 62, 72) * (1 - clamp(f, 136, 146))}
            transform={`rotate(${f * 1.5} 660 425)`}
          />
        </g>

        <g opacity={clamp(f, 98, 106)}>
          <path d={fiber1} stroke={V.ink} strokeWidth={28} fill="none" strokeLinecap="round" />
          <path d={fiber1} stroke={V.leaf} strokeWidth={16} fill="none" strokeLinecap="round" />
        </g>
        <g opacity={clamp(f, 138, 146)}>
          <path d={fiber2} stroke={V.ink} strokeWidth={26} fill="none" strokeLinecap="round" />
          <path d={fiber2} stroke={V.fur} strokeWidth={14} fill="none" strokeLinecap="round" />
        </g>

        {catchT > 0 && catchT < 1
          ? Array.from({length: 8}, (_, i) => {
              const a = (i / 8) * Math.PI * 2;
              return (
                <line
                  key={i}
                  x1={648 + Math.cos(a) * (50 + 40 * catchT)}
                  y1={428 + Math.sin(a) * (50 + 40 * catchT)}
                  x2={648 + Math.cos(a) * (66 + 70 * catchT)}
                  y2={428 + Math.sin(a) * (66 + 70 * catchT)}
                  stroke={V.yellow}
                  strokeWidth={9}
                  strokeLinecap="round"
                  opacity={1 - catchT}
                />
              );
            })
          : null}
        {catch2 > 0 && catch2 < 1
          ? Array.from({length: 8}, (_, i) => {
              const a = (i / 8) * Math.PI * 2;
              return (
                <line
                  key={i}
                  x1={355 + Math.cos(a) * (40 + 30 * catch2)}
                  y1={546 + Math.sin(a) * (40 + 30 * catch2)}
                  x2={355 + Math.cos(a) * (54 + 60 * catch2)}
                  y2={546 + Math.sin(a) * (54 + 60 * catch2)}
                  stroke={V.yellow}
                  strokeWidth={9}
                  strokeLinecap="round"
                  opacity={1 - catch2}
                />
              );
            })
          : null}
      </g>
      <circle cx={VIEW.cx} cy={VIEW.cy} r={VIEW.r} fill="none" stroke={V.ink} strokeWidth={14} />
      <circle cx={VIEW.cx} cy={VIEW.cy} r={VIEW.r - 14} fill="none" stroke={V.leaf} strokeWidth={8} />

      <Chip x={540} y={170} text="Ujung berkait" frame={f} start={64} end={124} size={44} bg={V.orange2} />
      <Chip x={770} y={705} text="Serat kain" frame={f} start={128} size={40} bg={V.green2} />
      <Chip x={300} y={790} text="Bulu" frame={f} start={160} size={40} bg={V.orange2} />
    </svg>
  );
};

// ---------------------------------------------------------------
// Adegan 6: ditiru pakai nilon - satu sisi berkait, sisi lain simpul
// ---------------------------------------------------------------
export const SceneNylon: React.FC<P> = ({frame}) => {
  const f = frame;
  const arrow = clamp(f, 20, 50);
  const pairBot = easeOut(clamp(f, 92, 112));
  const pairTop = easeOut(clamp(f, 136, 158));
  const hooks = 12 * clamp(f, 100, 150);
  const loops = 12 * clamp(f, 150, 215);
  return (
    <svg width={1080} height={880} viewBox="0 0 1080 880">
      <Burr
        x={190}
        y={220}
        r={64}
        spikes={16}
        rot={Math.sin(f / 8) * 6}
        sc={pop(f, 6, 14)}
      />
      <path
        d="M 280 210 C 350 120 430 120 500 202"
        stroke={V.ink}
        strokeWidth={9}
        fill="none"
        strokeLinecap="round"
        strokeDasharray="1"
        pathLength={1}
        strokeDashoffset={1 - arrow}
      />
      {arrow > 0.9 ? (
        <path
          d="M 474 184 L 506 210 L 466 222"
          stroke={V.ink}
          strokeWidth={9}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}
      <Spool
        x={700}
        y={220}
        color={V.green}
        frame={f}
        id="nylon"
        scale={0.95 * pop(f, 38, 14)}
      />

      <VelcroPair
        cx={540}
        cy={550}
        gap={190}
        hooks={hooks}
        loops={loops}
        botDx={-640 * (1 - pairBot)}
        topDx={640 * (1 - pairTop)}
        botOp={clamp(f, 92, 98)}
        topOp={clamp(f, 136, 142)}
      />

      <Chip x={440} y={90} text="Meniru" frame={f} start={24} end={100} size={44} />
      <Chip x={700} y={110} text="Nilon" frame={f} start={64} end={130} size={44} bg={V.green2} />
      <Chip x={300} y={765} text="Sisi kait" frame={f} start={108} size={44} bg={V.orange2} />
      <Chip x={720} y={345} text="Sisi simpul" frame={f} start={150} size={44} bg={V.green2} />
    </svg>
  );
};

// ---------------------------------------------------------------
// Adegan 7: ditempel mengunci rapat, ditarik terbuka lagi dengan mudah
// ---------------------------------------------------------------
export const SceneLock: React.FC<P> = ({frame}) => {
  const f = frame;
  const close = easeOut(clamp(f, 22, 60));
  const open = easeOut(clamp(f, 190, 208));
  const gap = 240 - 164 * close + 26 * open;
  const lift = 24 * easeOut(clamp(f, 150, 196));
  const tugWin = clamp(f, 84, 92) * (1 - clamp(f, 128, 136));
  const tug = 12 * Math.sin((f - 84) * 0.7) * tugWin;
  const pulseS = 1 + 0.05 * Math.sin(clamp(f, 58, 74) * Math.PI);
  const sparkT = clamp(f, 58, 76);
  const peelA = clamp(f, 146, 156) * (1 - clamp(f, 194, 208));
  const nudge = 8 * Math.sin(f * 0.3);
  return (
    <svg width={1080} height={880} viewBox="0 0 1080 880">
      <VelcroPair
        cx={540}
        cy={470}
        gap={gap}
        lift={lift}
        shift={tug}
        scale={pop(f, 0, 14) * pulseS}
        hookLen={50}
        hookR={12}
        loopDepth={28}
        stretch={30}
        layered
      />
      {sparkT > 0 && sparkT < 1
        ? Array.from({length: 10}, (_, i) => {
            const a = (i / 10) * Math.PI * 2;
            const cx = 540 + (i % 2 === 0 ? -120 : 120);
            return (
              <line
                key={i}
                x1={cx + Math.cos(a) * (30 + 50 * sparkT)}
                y1={470 + Math.sin(a) * (30 + 50 * sparkT)}
                x2={cx + Math.cos(a) * (46 + 80 * sparkT)}
                y2={470 + Math.sin(a) * (46 + 80 * sparkT)}
                stroke={V.yellow}
                strokeWidth={9}
                strokeLinecap="round"
                opacity={1 - sparkT}
              />
            );
          })
        : null}
      <g opacity={tugWin}>
        <path
          d="M 330 325 L 700 325 M 668 301 L 700 325 L 668 349"
          stroke={V.ink}
          strokeWidth={10}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 750 615 L 380 615 M 412 591 L 380 615 L 412 639"
          stroke={V.ink}
          strokeWidth={10}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g opacity={peelA} transform={`translate(${nudge * 0.4} ${-nudge})`}>
        <path
          d="M 850 440 C 925 390 935 270 880 190 M 915.8 206.5 L 880 190 L 883 229.3"
          stroke={V.ink}
          strokeWidth={10}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <Chip x={540} y={715} text="Mengunci rapat" frame={f} start={62} end={140} size={50} bg={V.green2} />
      <Chip x={540} y={715} text="Terbuka lagi" frame={f} start={150} size={50} bg={V.orange2} />
    </svg>
  );
};

// ---------------------------------------------------------------
// Adegan 8: dipakai di sepatu, jaket, tas, dan perlengkapan astronot
// ---------------------------------------------------------------
export const SceneUses: React.FC<P> = ({frame}) => {
  const f = frame;
  const items = [
    {x: 300, y: 235, name: "Sepatu", st: 38, Icon: Shoe, big: 1.12, col: V.orange},
    {x: 780, y: 235, name: "Jaket", st: 58, Icon: Jacket, big: 1.12, col: V.green},
    {x: 300, y: 600, name: "Tas", st: 76, Icon: Bag, big: 1.12, col: V.orange},
    {x: 780, y: 600, name: "Astronaut", st: 124, Icon: Astro, big: 1.22, col: V.yellow},
  ];
  const glow = clamp(f, 124, 140) * (0.6 + 0.4 * Math.sin(f / 5));
  const ring = clamp(f, 124, 150);
  return (
    <svg width={1080} height={880} viewBox="0 0 1080 880">
      <defs>
        <radialGradient id="us-glow">
          <stop offset="0" stopColor={V.yellow} stopOpacity={0.7} />
          <stop offset="1" stopColor={V.yellow} stopOpacity={0} />
        </radialGradient>
      </defs>
      {f >= 124 ? (
        <circle cx={780} cy={600} r={240} fill="url(#us-glow)" opacity={glow} />
      ) : null}
      {items.map((it, i) => {
        const s = pop(f, it.st, 16);
        const bob = Math.sin((f + i * 12) / 8) * 7;
        const wob = Math.sin((f + i * 9) / 10) * 3;
        const burst = clamp(f, it.st, it.st + 22);
        const sweep = clamp(f, it.st + 10, it.st + 34);
        const sp = clamp(f, it.st + 6, it.st + 22);
        return (
          <g key={i}>
            <g transform={grow(it.x, it.y, s)}>
              <clipPath id={`us-clip-${i}`}>
                <circle cx={it.x} cy={it.y} r={140} />
              </clipPath>
              <circle cx={it.x} cy={it.y} r={140} fill="#FFFFFF" fillOpacity={0.85} stroke={V.leaf} strokeWidth={10} />
              <g transform={`translate(${it.x} ${it.y + bob}) rotate(${wob}) scale(${it.big})`}>
                <it.Icon />
              </g>
              <g clipPath={`url(#us-clip-${i})`}>
                <g transform={`translate(${it.x} ${it.y}) skewX(-18)`}>
                  <rect
                    x={-213 + 380 * sweep}
                    y={-170}
                    width={46}
                    height={340}
                    fill="#FFFFFF"
                    opacity={sweep > 0 && sweep < 1 ? 0.7 : 0}
                  />
                </g>
              </g>
            </g>
            {burst > 0 && burst < 1 ? (
              <circle
                cx={it.x}
                cy={it.y}
                r={140 + 110 * burst}
                fill="none"
                stroke={it.col}
                strokeWidth={12 * (1 - burst)}
                opacity={1 - burst}
              />
            ) : null}
            {sp > 0 && sp < 1
              ? [
                  [-150, -120],
                  [158, -104],
                  [128, 132],
                ].map((o, k) => (
                  <Star
                    key={k}
                    x={it.x + o[0]}
                    y={it.y + o[1]}
                    s={0.65 * Math.sin(sp * Math.PI)}
                    rot={f * 3 + k * 40}
                  />
                ))
              : null}
            <Chip
              x={it.x}
              y={it.y + 176}
              text={it.name}
              frame={f}
              start={it.st + 4}
              size={40}
              bg={i % 2 === 0 ? V.green2 : V.orange2}
            />
          </g>
        );
      })}
      {ring > 0 && ring < 1 ? (
        <circle
          cx={780}
          cy={600}
          r={140 + 170 * ring}
          fill="none"
          stroke={V.yellow}
          strokeWidth={14 * (1 - ring)}
          opacity={1 - ring}
        />
      ) : null}
      {f > 130
        ? [
            {x: 640, y: 440},
            {x: 912, y: 455},
            {x: 916, y: 725},
          ].map((p, i) => (
            <Star key={i} x={p.x} y={p.y} s={pop(f, 130 + i * 6)} rot={f * 3} />
          ))
        : null}
    </svg>
  );
};

// ---------------------------------------------------------------
// Adegan 9: hal kecil menyimpan ide besar (biji berubah jadi bola lampu ide)
// ---------------------------------------------------------------
export const SceneIdea: React.FC<P> = ({frame}) => {
  const f = frame;
  const bulb = pop(f, 60, 18);
  const e = easeOut(clamp(f, 62, 90));
  const burrR = 40 + 36 * e;
  const burrY = 470 + (400 - 470) * e + (1 - e) * Math.sin(f / 6) * 6;
  const rayOp = clamp(f, 66, 90) * (0.75 + 0.25 * Math.sin(f / 5));
  const orbit = clamp(f, 96, 112);
  const icons = [Shoe, Jacket, Bag, Astro];
  const cf = clamp(f, 165, 215);
  const colors = [V.orange, V.green, V.yellow, V.leaf, V.orange2];
  const bulbPulse =
    1 +
    0.03 * Math.sin(f / 5) * clamp(f, 90, 100) +
    0.06 * Math.sin(clamp(f, 165, 185) * Math.PI);
  const spin = f * 0.035 + Math.max(0, f - 130) * 0.02;
  const glow = clamp(f, 62, 90) * (0.55 + 0.25 * Math.sin(f / 6));
  const rings = [
    {t: clamp(f, 60, 92), c: V.orange},
    {t: clamp(f, 118, 152), c: V.green},
    {t: clamp(f, 165, 205), c: V.orange2},
  ];
  return (
    <svg width={1080} height={880} viewBox="0 0 1080 880">
      <defs>
        <radialGradient id="id-glow">
          <stop offset="0" stopColor={V.yellow} stopOpacity={0.75} />
          <stop offset="1" stopColor={V.yellow} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={540} cy={410} r={340} fill="url(#id-glow)" opacity={glow} />
      {rings.map((r, i) =>
        r.t > 0 && r.t < 1 ? (
          <circle
            key={i}
            cx={540}
            cy={410}
            r={180 + 260 * r.t}
            fill="none"
            stroke={r.c}
            strokeWidth={14 * (1 - r.t)}
            opacity={1 - r.t}
          />
        ) : null
      )}
      <g opacity={rayOp}>
        {Array.from({length: 14}, (_, i) => (
          <line
            key={i}
            x1={540}
            y1={410 - 215}
            x2={540}
            y2={410 - (i % 2 === 0 ? 285 : 258)}
            stroke={V.orange}
            strokeWidth={14}
            strokeLinecap="round"
            transform={`rotate(${i * (360 / 14) + f * 0.6} 540 410)`}
          />
        ))}
      </g>

      <g transform={grow(540, 410, bulb * bulbPulse)}>
        <rect x={480} y={560} width={120} height={36} rx={12} fill="#B8BFCC" stroke={V.ink} strokeWidth={6} />
        <rect x={494} y={592} width={92} height={28} rx={12} fill={V.ink} />
        <circle cx={540} cy={410} r={172} fill={V.yellow} stroke={V.ink} strokeWidth={8} />
        <path
          d="M 420 330 A 140 140 0 0 1 500 260"
          stroke="#FFFFFF"
          strokeOpacity={0.7}
          strokeWidth={14}
          fill="none"
          strokeLinecap="round"
        />
      </g>

      <Burr
        x={540}
        y={burrY}
        r={burrR}
        spikes={16}
        rot={Math.sin(f / 9) * 6 + f * 0.4}
        sc={pop(f, 4, 14)}
      />

      {[0, 1, 2, 3].map((k) => {
        const Icon = icons[k];
        const a = spin + (k * Math.PI) / 2;
        return (
          <g
            key={k}
            opacity={orbit}
            transform={`translate(${540 + 330 * Math.cos(a)} ${420 + 250 * Math.sin(a)}) scale(${0.38 * orbit})`}
          >
            <Icon />
          </g>
        );
      })}

      {cf > 0
        ? Array.from({length: 20}, (_, j) => {
            const a = j * 0.33;
            const sp = 0.55 + (j % 4) * 0.22;
            return (
              <rect
                key={j}
                x={-9}
                y={-9}
                width={18}
                height={18}
                rx={4}
                fill={colors[j % 5]}
                opacity={1 - cf * 0.6}
                transform={`translate(${540 + Math.cos(a) * cf * 340 * sp} ${
                  420 + Math.sin(a) * cf * 260 * sp + 280 * cf * cf
                }) rotate(${cf * 360 + j * 20})`}
              />
            );
          })
        : null}

      <Chip x={540} y={330} text="Hal kecil" frame={f} start={14} end={70} size={48} />
      <Chip x={540} y={62} text="Ide besar" frame={f} start={70} size={52} bg={V.orange2} />
    </svg>
  );
};
