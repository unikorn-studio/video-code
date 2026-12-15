import React from "react";
import {clamp, easeOut, pop} from "./shared";
import {
  BURR_R,
  BURR_ROT,
  Burr,
  Chip,
  Hand,
  V,
  VIEW,
  VelcroPair,
} from "./Parts";

type P = {frame: number};

const bump = (f: number, s: number, u: number, d: number) =>
  easeOut(clamp(f, s, s + u)) - easeOut(clamp(f, s + u, s + u + d));

const grow = (cx: number, cy: number, s: number) =>
  `translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`;

// ---------------------------------------------------------------
// Adegan 1 (HOOK): biji menempel di kain, ditarik tidak lepas,
// lalu berubah bentuk menjadi strip Velcro
// ---------------------------------------------------------------
export const SceneHook: React.FC<P> = ({frame}) => {
  const f = frame;
  const d =
    80 * bump(f, 34, 14, 10) +
    105 * bump(f, 70, 14, 10) +
    130 * bump(f, 104, 12, 8);
  const m = easeOut(clamp(f, 126, 150));
  const sx = 1 + d / 650;
  const left = 110;
  const top = 300;
  const cw = 520;
  const ch = 300;
  const cloth = pop(f, 0, 14) * (1 - 0.15 * m);
  const clothOp = 1 - easeOut(clamp(f, 120, 146));
  const bx0 = left + 330 * sx + d * 0.25;
  const by0 = 450;
  const bx = bx0 + (540 - bx0) * m;
  const by = by0 + (440 - by0) * m;
  const burrS = pop(f, 0, 14) * (1 - m);
  const handX =
    bx0 + 105 + (1 - easeOut(clamp(f, 14, 34))) * 520 + easeOut(clamp(f, 118, 140)) * 620;
  const tension = clamp(d, 40, 70) * (1 - m);

  const vs = pop(f, 144, 16) * (1 + 0.05 * Math.sin(clamp(f, 174, 190) * Math.PI));
  const vgap =
    230 -
    222 * easeOut(clamp(f, 156, 176)) +
    90 * easeOut(clamp(f, 198, 218));
  const ring = clamp(f, 146, 172);

  return (
    <svg width={1080} height={880} viewBox="0 0 1080 880">
      <g
        opacity={clothOp}
        transform={grow(left + cw / 2, top + ch / 2, cloth)}
      >
        <g transform={`translate(${left} ${top}) scale(${sx} 1)`}>
          <clipPath id="hk-cloth">
            <rect x={0} y={0} width={cw} height={ch} rx={28} />
          </clipPath>
          <rect width={cw} height={ch} rx={28} fill={V.orange} stroke={V.ink} strokeWidth={6} />
          <g clipPath="url(#hk-cloth)">
            {Array.from({length: 14}, (_, i) => (
              <line
                key={i}
                x1={-40 + i * 50}
                y1={ch + 20}
                x2={60 + i * 50}
                y2={-20}
                stroke="#FFFFFF"
                strokeOpacity={0.22}
                strokeWidth={16}
              />
            ))}
          </g>
          <rect
            x={18}
            y={18}
            width={cw - 36}
            height={ch - 36}
            rx={18}
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity={0.7}
            strokeWidth={4}
            strokeDasharray="14 12"
          />
        </g>
      </g>

      <Hand x={handX} y={by0} squeeze={clamp(d, 0, 100) / 100} />

      {[200, 235, 270].map((a) => {
        const r = (a * Math.PI) / 180;
        return (
          <line
            key={a}
            x1={bx0 + Math.cos(r) * 118}
            y1={by0 + Math.sin(r) * 118}
            x2={bx0 + Math.cos(r) * 146}
            y2={by0 + Math.sin(r) * 146}
            stroke={V.ink}
            strokeWidth={7}
            strokeLinecap="round"
            opacity={tension}
          />
        );
      })}

      <Burr
        x={bx}
        y={by}
        r={88}
        spikes={18}
        rot={Math.sin(f / 6) * 3 + d * 0.1 + m * 360}
        sc={burrS}
      />

      <Chip x={370} y={225} text="Susah dicabut" frame={f} start={40} end={120} />

      {ring > 0 && ring < 1 ? (
        <>
          <circle
            cx={540}
            cy={440}
            r={40 + 300 * ring}
            fill="none"
            stroke={V.orange}
            strokeWidth={14 * (1 - ring)}
            opacity={1 - ring}
          />
          {Array.from({length: 10}, (_, i) => {
            const a = (i / 10) * Math.PI * 2;
            return (
              <circle
                key={i}
                cx={540 + Math.cos(a) * (60 + 260 * ring)}
                cy={440 + Math.sin(a) * (60 + 260 * ring)}
                r={10 * (1 - ring)}
                fill={i % 2 === 0 ? V.green : V.orange}
              />
            );
          })}
        </>
      ) : null}

      {f >= 140 ? (
        <VelcroPair cx={540} cy={470} gap={vgap} scale={vs} />
      ) : null}
      <Chip x={540} y={215} text="Velcro" frame={f} start={146} size={56} bg={V.orange2} />
    </svg>
  );
};

// ---------------------------------------------------------------
// Adegan 2: Swiss, 1941 - De Mestral jalan bareng anjingnya
// ---------------------------------------------------------------
const SPAN = 1560;
const wrapX = (x: number, f: number, speed: number) =>
  (((x - f * speed) % SPAN) + SPAN) % SPAN - 240;

export const SceneSwiss: React.FC<P> = ({frame}) => {
  const f = frame;
  const phase = f * 0.32;
  const bobP = Math.abs(Math.sin(phase)) * 6;
  const bobD = Math.abs(Math.sin(phase + 1)) * 5;
  const year = 1941 - Math.round((1 - easeOut(clamp(f, 0, 10))) * 11);
  const far = [
    {x: 0, h: 260},
    {x: 330, h: 330},
    {x: 640, h: 240},
    {x: 980, h: 300},
    {x: 1290, h: 280},
  ];
  const trees = [0, 320, 650, 980, 1290];
  const sun = clamp(f, 0, 20);
  const handX = 488;
  const handY = 745 - bobP - 134;
  const collarX = 720 + 72;
  const collarY = 745 - bobD - 126;

  const legP = (k: number) => Math.sin(phase + k * Math.PI) * 32;
  const legD = (k: number) => Math.sin(phase + k * Math.PI) * 26;
  const wag = Math.sin(f * 0.5) * 12;

  return (
    <svg width={1080} height={880} viewBox="0 0 1080 880">
      <g transform={`translate(880 255) scale(${sun})`}>
        <g transform={`rotate(${f * 0.8})`}>
          {Array.from({length: 12}, (_, i) => (
            <line
              key={i}
              x1={0}
              y1={-82}
              x2={0}
              y2={-104}
              stroke={V.orange}
              strokeWidth={9}
              strokeLinecap="round"
              transform={`rotate(${i * 30})`}
            />
          ))}
        </g>
        <circle r={64} fill={V.orange} stroke={V.ink} strokeWidth={6} />
      </g>

      {far.map((m, i) => {
        const x = wrapX(m.x, f, 0.18);
        const w = 380;
        const y0 = 640;
        const cap = `M ${x - w * 0.11} ${y0 - m.h * 0.78} L ${x} ${y0 - m.h} L ${
          x + w * 0.11
        } ${y0 - m.h * 0.78} L ${x + w * 0.05} ${y0 - m.h * 0.84} L ${x} ${
          y0 - m.h * 0.76
        } L ${x - w * 0.05} ${y0 - m.h * 0.84} Z`;
        return (
          <g key={i}>
            <path
              d={`M ${x - w / 2} ${y0} L ${x} ${y0 - m.h} L ${x + w / 2} ${y0} Z`}
              fill="#A9D8B8"
              stroke={V.ink}
              strokeWidth={5}
              strokeLinejoin="round"
            />
            <path d={cap} fill="#FFFFFF" stroke={V.ink} strokeWidth={4} strokeLinejoin="round" />
          </g>
        );
      })}

      {[0, 520, 1040].map((hx, i) => (
        <ellipse
          key={i}
          cx={wrapX(hx, f, 0.7)}
          cy={690}
          rx={330}
          ry={110}
          fill={V.green}
          stroke={V.ink}
          strokeWidth={5}
        />
      ))}

      <rect x={0} y={700} width={1080} height={180} fill={V.green2} />
      <rect x={0} y={700} width={1080} height={8} fill={V.ink} />
      {Array.from({length: 10}, (_, i) => (
        <rect
          key={i}
          x={wrapX(i * 156, f, 5) }
          y={800}
          width={70}
          height={14}
          rx={7}
          fill="#FFFFFF"
          opacity={0.35}
        />
      ))}

      {trees.map((tx, i) => {
        const x = wrapX(tx, f, 3);
        return (
          <g key={i}>
            <rect x={x - 8} y={660} width={16} height={44} fill={V.ink} />
            <path d={`M ${x - 52} 672 L ${x} 570 L ${x + 52} 672 Z`} fill={V.green2} stroke={V.ink} strokeWidth={5} strokeLinejoin="round" />
            <path d={`M ${x - 40} 620 L ${x} 530 L ${x + 40} 620 Z`} fill={V.green} stroke={V.ink} strokeWidth={5} strokeLinejoin="round" />
          </g>
        );
      })}

      {/* tali anjing */}
      <path
        d={`M ${handX} ${handY} Q ${(handX + collarX) / 2} ${
          Math.max(handY, collarY) + 50
        } ${collarX} ${collarY}`}
        stroke={V.ink}
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
      />

      {/* De Mestral */}
      <g transform={`translate(400 ${745 - bobP})`}>
        {[0, 1].map((k) => (
          <g key={k}>
            <line x1={-12 + k * 24} y1={-84} x2={-12 + k * 24 + legP(k)} y2={-2} stroke={V.ink} strokeWidth={24} strokeLinecap="round" />
            <line x1={-12 + k * 24} y1={-84} x2={-12 + k * 24 + legP(k)} y2={-2} stroke={V.green2} strokeWidth={14} strokeLinecap="round" />
            <ellipse cx={-12 + k * 24 + legP(k) + 10} cy={2} rx={24} ry={10} fill={V.ink} />
          </g>
        ))}
        <rect x={-44} y={-212} width={88} height={132} rx={30} fill={V.green} stroke={V.ink} strokeWidth={6} />
        <rect x={-32} y={-216} width={64} height={18} rx={8} fill={V.orange} stroke={V.ink} strokeWidth={5} />
        <line x1={30} y1={-190} x2={88} y2={-134} stroke={V.ink} strokeWidth={24} strokeLinecap="round" />
        <line x1={30} y1={-190} x2={88} y2={-134} stroke={V.green} strokeWidth={14} strokeLinecap="round" />
        <circle cx={90} cy={-132} r={13} fill={V.skin} stroke={V.ink} strokeWidth={5} />
        <circle cx={0} cy={-254} r={36} fill={V.skin} stroke={V.ink} strokeWidth={6} />
        <circle cx={14} cy={-250} r={4} fill={V.ink} />
        <path d="M -38 -262 A 38 38 0 0 1 38 -262 Z" fill={V.orange2} stroke={V.ink} strokeWidth={5} strokeLinejoin="round" />
        <rect x={-52} y={-266} width={104} height={12} rx={6} fill={V.orange2} stroke={V.ink} strokeWidth={5} />
      </g>

      {/* anjing */}
      <g transform={`translate(720 ${745 - bobD})`}>
        <path
          d={`M -74 -108 Q -112 ${-150 - wag} -98 ${-176 - wag}`}
          stroke={V.ink}
          strokeWidth={22}
          fill="none"
          strokeLinecap="round"
        />
        <path
          d={`M -74 -108 Q -112 ${-150 - wag} -98 ${-176 - wag}`}
          stroke={V.fur}
          strokeWidth={12}
          fill="none"
          strokeLinecap="round"
        />
        {[-48, -26, 28, 50].map((lx, i) => (
          <g key={i}>
            <line x1={lx} y1={-62} x2={lx + legD(i % 2)} y2={-2} stroke={V.ink} strokeWidth={24} strokeLinecap="round" />
            <line x1={lx} y1={-62} x2={lx + legD(i % 2)} y2={-2} stroke={V.fur} strokeWidth={14} strokeLinecap="round" />
          </g>
        ))}
        <ellipse cx={0} cy={-92} rx={78} ry={44} fill={V.fur} stroke={V.ink} strokeWidth={6} />
        <circle cx={84} cy={-128} r={34} fill={V.fur} stroke={V.ink} strokeWidth={6} />
        <ellipse cx={112} cy={-118} rx={22} ry={15} fill={V.fur} stroke={V.ink} strokeWidth={5} />
        <circle cx={130} cy={-122} r={6} fill={V.ink} />
        <ellipse cx={66} cy={-146} rx={13} ry={28} transform="rotate(20 66 -146)" fill="#C98B4C" stroke={V.ink} strokeWidth={5} />
        <circle cx={94} cy={-136} r={4} fill={V.ink} />
        <line x1={64} y1={-100} x2={80} y2={-152} stroke={V.orange} strokeWidth={12} strokeLinecap="round" />
      </g>

      <Chip x={330} y={105} text={String(year)} frame={f} start={2} size={84} bg={V.orange2} />
      <g transform={grow(570, 105, pop(f, 76, 14))}>
        <rect x={542} y={77} width={56} height={56} rx={8} fill={V.red} stroke="#FFFFFF" strokeWidth={4} />
        <path d="M 570 87 L 570 123 M 552 105 L 588 105" stroke="#FFFFFF" strokeWidth={11} />
      </g>
      <Chip x={750} y={105} text="Swiss" frame={f} start={78} size={54} />
      <Chip x={400} y={385} text="George de Mestral" frame={f} start={118} size={38} bg={V.green2} />
    </svg>
  );
};

// ---------------------------------------------------------------
// Adegan 3: celana dan bulu anjing penuh biji burdock
// ---------------------------------------------------------------
export const SceneBurrs: React.FC<P> = ({frame}) => {
  const f = frame;
  const pants: number[][] = [
    [250, 290, 60],
    [380, 420, 54],
    [210, 510, 66],
    [400, 590, 58],
    [290, 660, 52],
  ];
  const fur: number[][] = [
    [700, 290, 58],
    [820, 410, 54],
    [660, 510, 64],
    [830, 590, 56],
    [730, 660, 52],
  ];
  const hairs = Array.from({length: 46}, (_, i) => ({
    x: 600 + ((i * 53) % 310),
    y: 190 + ((i * 97) % 520),
  }));
  const place = (list: number[][], side: number) =>
    list.map((b, i) => {
      const st = 16 + i * 9 + side * 4;
      const t = easeOut(clamp(f, st, st + 10));
      return (
        <Burr
          key={`${side}-${i}`}
          x={b[0]}
          y={b[1] - (1 - t) * 120}
          r={b[2]}
          spikes={14}
          rot={i * 40 + side * 20 + Math.sin(f / 7 + i) * 4}
          sc={pop(f, st, 12)}
        />
      );
    });
  return (
    <svg width={1080} height={880} viewBox="0 0 1080 880">
      <clipPath id="bu-pants">
        <path d="M 110 150 L 480 150 L 520 740 L 80 740 Z" />
      </clipPath>
      <path d="M 110 150 L 480 150 L 520 740 L 80 740 Z" fill="#434A6B" stroke={V.ink} strokeWidth={6} strokeLinejoin="round" />
      <g clipPath="url(#bu-pants)">
        {Array.from({length: 16}, (_, i) => (
          <line key={i} x1={60 + i * 40} y1={820} x2={140 + i * 40} y2={150} stroke="#FFFFFF" strokeOpacity={0.1} strokeWidth={14} />
        ))}
        <rect x={70} y={690} width={460} height={60} fill="#2F3552" />
        <line x1={300} y1={150} x2={310} y2={690} stroke={V.ink} strokeOpacity={0.5} strokeWidth={5} strokeDasharray="14 12" />
      </g>

      <rect x={580} y={150} width={350} height={590} rx={110} fill={V.fur} stroke={V.ink} strokeWidth={6} />
      {hairs.map((h, i) => (
        <path
          key={i}
          d={`M ${h.x} ${h.y} q 10 -16 24 -6`}
          stroke="#D9A065"
          strokeWidth={5}
          fill="none"
          strokeLinecap="round"
        />
      ))}

      {place(pants, 0)}
      {place(fur, 1)}

      <Chip x={300} y={92} text="Celana" frame={f} start={14} size={46} />
      <Chip x={760} y={92} text="Bulu anjing" frame={f} start={24} size={46} />
      <Chip x={540} y={790} text="Nempel erat" frame={f} start={70} size={46} bg={V.orange2} />
    </svg>
  );
};

// ---------------------------------------------------------------
// Adegan 4: tidak dibuang, malah dilihat di bawah mikroskop
// ---------------------------------------------------------------
export const SceneScope: React.FC<P> = ({frame}) => {
  const f = frame;
  const go = bump(f, 2, 20, 18);
  const goT = easeOut(clamp(f, 56, 92));
  let bx = 260 + 360 * go;
  let by = 600 - 110 * Math.sin(go * Math.PI * 0.9);
  let br = 70;
  if (f >= 50) {
    bx = 260 + (540 - 260) * goT;
    by = 600 + (628 - 600) * goT;
    br = 70 - 36 * goT;
  }
  const binOp = 1 - clamp(f, 52, 62);
  const cross = pop(f, 30, 10);
  const mOp = clamp(f, 50, 56) * (1 - clamp(f, 122, 140));
  const armDraw = clamp(f, 54, 72);

  const v = easeOut(clamp(f, 102, 142));
  const vr = 20 + (VIEW.r - 20) * v;
  const vcy = 278 + (VIEW.cy - 278) * v;
  const showView = f >= 102;
  const burrOnStage = f < 138;

  return (
    <svg width={1080} height={880} viewBox="0 0 1080 880">
      {/* tempat sampah */}
      <g opacity={binOp} transform={`translate(780 610) scale(1.35)`}>
        <path d="M -60 -66 L 60 -66 L 48 72 L -48 72 Z" fill={V.leaf} stroke={V.ink} strokeWidth={6} strokeLinejoin="round" />
        {[-24, 0, 24].map((x) => (
          <line key={x} x1={x} y1={-40} x2={x * 0.8} y2={50} stroke={V.ink} strokeOpacity={0.35} strokeWidth={6} strokeLinecap="round" />
        ))}
        <rect x={-74} y={-96} width={148} height={26} rx={10} fill={V.green2} stroke={V.ink} strokeWidth={6} />
        <rect x={-22} y={-112} width={44} height={18} rx={8} fill={V.green2} stroke={V.ink} strokeWidth={6} />
        <g transform={`scale(${cross})`}>
          <line x1={-44} y1={-34} x2={44} y2={54} stroke={V.red} strokeWidth={16} strokeLinecap="round" />
          <line x1={44} y1={-34} x2={-44} y2={54} stroke={V.red} strokeWidth={16} strokeLinecap="round" />
        </g>
      </g>

      {/* mikroskop */}
      <g opacity={mOp}>
        <g transform={grow(540, 790, pop(f, 50, 12))}>
          <rect x={400} y={770} width={280} height={44} rx={16} fill={V.ink} />
        </g>
        <path
          d="M 640 775 C 740 740 750 470 640 400"
          stroke={V.ink}
          strokeWidth={56}
          fill="none"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - armDraw}
        />
        <path
          d="M 640 775 C 740 740 750 470 640 400"
          stroke={V.green2}
          strokeWidth={42}
          fill="none"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - armDraw}
        />
        <g transform={grow(540, 400, pop(f, 62, 14))}>
          <rect x={490} y={300} width={100} height={220} rx={22} fill={V.green} stroke={V.ink} strokeWidth={6} />
          <rect x={506} y={316} width={14} height={180} rx={7} fill="#FFFFFF" opacity={0.35} />
        </g>
        <g transform={grow(540, 275, pop(f, 68, 12))}>
          <rect x={510} y={248} width={60} height={56} rx={12} fill={V.ink} />
        </g>
        <g transform={grow(540, 540, pop(f, 72, 12))}>
          <rect x={515} y={518} width={50} height={40} rx={8} fill={V.ink} />
        </g>
        <g transform={grow(540, 666, pop(f, 76, 12))}>
          <rect x={440} y={655} width={200} height={22} rx={10} fill={V.ink} />
        </g>
        <g transform={grow(540, 730, pop(f, 80, 12))}>
          <circle cx={540} cy={730} r={18} fill={V.orange} stroke={V.ink} strokeWidth={5} />
          {[-1, 0, 1].map((k) => (
            <line key={k} x1={540 + k * 14} y1={700} x2={540 + k * 34} y2={662} stroke={V.yellow} strokeWidth={6} strokeLinecap="round" />
          ))}
        </g>
      </g>

      {burrOnStage ? (
        <Burr
          x={bx}
          y={by}
          r={br}
          spikes={14}
          rot={go * 200 + (f >= 56 ? 20 : 0) + Math.sin(f / 5) * 3}
          sc={pop(f, 0, 12)}
        />
      ) : null}

      {/* lensa */}
      {showView ? (
        <g>
          <clipPath id="sc-view">
            <circle cx={VIEW.cx} cy={vcy} r={vr} />
          </clipPath>
          <circle cx={VIEW.cx} cy={vcy} r={vr} fill="#FFFDF6" />
          <g clipPath="url(#sc-view)">
            <Burr
              x={VIEW.cx}
              y={vcy}
              r={BURR_R * (vr / VIEW.r)}
              spikes={18}
              rot={BURR_ROT + (1 - v) * 120}
            />
            <path
              d={`M ${VIEW.cx - vr * 0.78} ${vcy - vr * 0.2} A ${vr * 0.8} ${vr * 0.8} 0 0 1 ${
                VIEW.cx - vr * 0.2
              } ${vcy - vr * 0.78}`}
              stroke="#FFFFFF"
              strokeOpacity={0.8}
              strokeWidth={Math.max(2, vr * 0.03)}
              fill="none"
              strokeLinecap="round"
            />
          </g>
          <circle cx={VIEW.cx} cy={vcy} r={vr} fill="none" stroke={V.ink} strokeWidth={14} />
          <circle cx={VIEW.cx} cy={vcy} r={Math.max(0, vr - 14)} fill="none" stroke={V.leaf} strokeWidth={8} />
        </g>
      ) : null}

      <Chip x={540} y={330} text="Tidak dibuang" frame={f} start={22} end={56} size={44} />
      <Chip x={250} y={400} text="Mikroskop" frame={f} start={80} end={126} size={46} bg={V.orange2} />
    </svg>
  );
};
