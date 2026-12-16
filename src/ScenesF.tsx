import React from "react";
import {interpolateColors} from "remotion";
import {FONT, Star, clamp, easeOut, pop} from "./shared";
import {Chip, V} from "./Parts";
import {
  O,
  Bubbles,
  Coral,
  Fish,
  Ray,
  arcP,
  grow,
  waveD,
} from "./ScenesE";

type P = {frame: number};

// ---------------------------------------------------------------
// Adegan 4: tabung digambar dengan ukuran, dirakit di Singapura,
// lalu diturunkan ke laut (kamera bergeser antar tiga area)
// ---------------------------------------------------------------
export const SceneBuild: React.FC<P> = ({frame}) => {
  const f = frame;
  const wx =
    -1080 * easeOut(clamp(f, 116, 140)) - 1080 * easeOut(clamp(f, 170, 192));

  // area 1: gambar teknik
  const tubeP = clamp(f, 28, 66);
  const hP = clamp(f, 52, 84);
  const vP = clamp(f, 90, 108);
  const c9 = easeOut(clamp(f, 54, 90));
  const c5 = easeOut(clamp(f, 94, 116));
  const tubeD =
    "M 320 270 L 640 270 A 150 150 0 0 1 640 570 L 320 570 A 150 150 0 0 1 320 270 Z";

  // area 2: perakitan
  const ox = 1080;
  const cloudX = ox + 160 + ((f * 0.6) % 700);
  const heights = [220, 330, 260, 380, 240, 300];

  // area 3: laut
  const oz = 2160;
  const bob = Math.sin(f / 9) * 5;
  const te = clamp(f, 186, 232);
  const ty = 260 + 380 * te;
  const split = clamp(f, 202, 224);
  const year = 2000 + Math.round(5 * easeOut(clamp(f, 208, 228)));
  const shift = (f * 0.8) % 120;

  return (
    <svg width={1080} height={880} viewBox="0 0 1080 880">
      <defs>
        <linearGradient id="bd-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={O.sea2} />
          <stop offset="1" stopColor={O.sea} />
        </linearGradient>
        <clipPath id="bd-z2">
          <rect x={ox + 60} y={30} width={960} height={820} rx={44} />
        </clipPath>
        <clipPath id="bd-z3">
          <rect x={oz + 60} y={30} width={960} height={820} rx={44} />
        </clipPath>
      </defs>
      <g transform={`translate(${wx} 0)`}>
        {/* ===== AREA 1: gambar teknik ===== */}
        <rect x={60} y={30} width={960} height={820} rx={44} fill={O.deep} stroke={O.ink} strokeWidth={8} />
        {Array.from({length: 13}, (_, i) => (
          <line key={i} x1={120 + i * 70} y1={50} x2={120 + i * 70} y2={830} stroke="#FFFFFF" strokeOpacity={0.08} strokeWidth={3} />
        ))}
        {Array.from({length: 11}, (_, i) => (
          <line key={i} x1={80} y1={80 + i * 70} x2={1000} y2={80 + i * 70} stroke="#FFFFFF" strokeOpacity={0.08} strokeWidth={3} />
        ))}
        <path d={tubeD} fill="#FFFFFF" fillOpacity={0.12 * tubeP} stroke="#FFFFFF" strokeWidth={8} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - tubeP} />
        {[0, 1, 2, 3, 4].map((i) => {
          const p = clamp(f, 44 + i * 5, 56 + i * 5);
          return (
            <line key={i} x1={320 + i * 80} y1={270} x2={320 + i * 80} y2={570} stroke="#FFFFFF" strokeOpacity={0.7} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
          );
        })}
        <path d="M 170 640 L 790 640" stroke={O.yellow} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - hP} />
        <path d="M 194 622 L 170 640 L 194 658 M 766 622 L 790 640 L 766 658" stroke={O.yellow} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={clamp(f, 80, 86)} />
        <path d="M 835 270 L 835 570" stroke={O.yellow} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - vP} />
        <path d="M 817 294 L 835 270 L 853 294 M 817 546 L 835 570 L 853 546" stroke={O.yellow} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={clamp(f, 104, 110)} />
        <Chip x={480} y={715} text={`${Math.round(9 * c9)} m`} frame={f} start={54} size={56} bg={O.orange2} />
        <Chip x={925} y={420} text={`${Math.round(5 * c5)} m`} frame={f} start={92} size={46} bg={O.orange2} />

        {/* ===== AREA 2: perakitan di darat ===== */}
        <g clipPath="url(#bd-z2)">
          <rect x={ox + 60} y={30} width={960} height={820} fill="#DDF3F8" />
          <g transform={`translate(${cloudX - ox - 160 + ox - 0} 0)`} />
          <g opacity={0.9}>
            <ellipse cx={cloudX} cy={110} rx={70} ry={28} fill="#FFFFFF" />
            <ellipse cx={cloudX + 40} cy={96} rx={50} ry={26} fill="#FFFFFF" />
          </g>
          {heights.map((h, i) => (
            <rect key={i} x={ox + 110 + i * 150} y={650 - h} width={100} height={h} fill="#B7D7E6" stroke={O.ink} strokeWidth={4} />
          ))}
          <rect x={ox + 60} y={650} width={960} height={200} fill="#C9D3DC" stroke={O.ink} strokeWidth={5} />
          <rect x={ox + 60} y={690} width={960} height={10} fill="#FFFFFF" opacity={0.5} />
          <rect x={ox + 950} y={160} width={24} height={490} fill={O.orange} stroke={O.ink} strokeWidth={4} />
          <rect x={ox + 240} y={160} width={734} height={22} fill={O.orange} stroke={O.ink} strokeWidth={4} />
          <rect x={ox + 900} y={182} width={60} height={50} fill={O.ink} />
          {[0, 1, 2, 3, 4].map((i) => {
            const s0 = 122 + i * 8;
            if (f < s0) return null;
            const t = clamp(f, s0, s0 + 12);
            const segX = ox + 265 + 55 + i * 110;
            const off = -(1 - easeOut(t)) * 300;
            const land = clamp(f, s0 + 12, s0 + 24);
            return (
              <g key={i}>
                {t < 1 ? (
                  <line x1={segX} y1={182} x2={segX} y2={480 + off} stroke={O.ink} strokeWidth={5} />
                ) : null}
                <g transform={`translate(0 ${off})`}>
                  <rect x={segX - 55} y={480} width={110} height={170} rx={16} fill={i % 2 === 0 ? "#CFF3FA" : "#B5E8F2"} stroke={O.ink} strokeWidth={6} />
                  <circle cx={segX} cy={565} r={26} fill="#FFFFFF" stroke={O.ink} strokeWidth={5} />
                </g>
                {land > 0 && land < 1 ? (
                  <circle cx={segX} cy={650} r={20 + 50 * land} fill="none" stroke={O.yellow} strokeWidth={8 * (1 - land)} opacity={1 - land} />
                ) : null}
              </g>
            );
          })}
          <Chip x={ox + 540} y={90} text="Dirakit di darat" frame={f} start={124} end={156} size={44} bg={O.orange2} />
          <Chip x={ox + 540} y={90} text="Singapura" frame={f} start={160} size={56} bg={O.deep} />
        </g>
        <rect x={ox + 60} y={30} width={960} height={820} rx={44} fill="none" stroke={O.ink} strokeWidth={8} />

        {/* ===== AREA 3: diturunkan ke laut ===== */}
        <g clipPath="url(#bd-z3)">
          <rect x={oz + 60} y={30} width={960} height={450} fill="#DDF3F8" />
          <rect x={oz + 60} y={480} width={960} height={370} fill="url(#bd-sea)" />
          <g transform={`translate(${oz + 60 + 0} ${bob})`}>
            <path d="M 540 440 L 980 440 L 920 510 L 600 510 Z" fill={O.orange2} stroke={O.ink} strokeWidth={6} strokeLinejoin="round" />
            <rect x={780} y={360} width={100} height={80} fill="#FFFFFF" stroke={O.ink} strokeWidth={5} />
            <rect x={800} y={380} width={26} height={26} fill={O.glass} stroke={O.ink} strokeWidth={3} />
            <rect x={680} y={230} width={20} height={210} fill={O.ink} />
            <line x1={690} y1={240} x2={360} y2={240} stroke={O.ink} strokeWidth={12} strokeLinecap="round" />
            <line x1={690} y1={250} x2={440} y2={240} stroke={O.ink} strokeWidth={4} />
          </g>
          <line x1={oz + 420} y1={240 + bob} x2={oz + 420} y2={ty - 65} stroke={O.ink} strokeWidth={5} />
          <g transform={`translate(${oz + 420} ${ty})`}>
            <rect x={-130} y={-65} width={260} height={130} rx={65} fill="#CFF3FA" stroke={O.ink} strokeWidth={6} />
            {[-70, -23, 23, 70].map((x) => (
              <line key={x} x1={x} y1={-65} x2={x} y2={65} stroke={O.ink} strokeOpacity={0.35} strokeWidth={4} />
            ))}
            <circle cx={0} cy={0} r={24} fill="#FFFFFF" stroke={O.ink} strokeWidth={5} />
          </g>
          <rect x={oz + 60} y={480} width={960} height={370} fill={O.sea} opacity={0.35} />
          <g transform={`translate(${shift} 0)`}>
            <path d={waveD(480)} transform={`translate(${oz + 60} 0)`} stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" />
          </g>
          {split > 0 && split < 1 ? (
            <g>
              <ellipse cx={oz + 420} cy={480} rx={20 + 110 * split} ry={8 + 26 * split} fill="none" stroke="#FFFFFF" strokeWidth={8 * (1 - split)} opacity={1 - split} />
              {Array.from({length: 8}, (_, i) => {
                const a = Math.PI + ((i + 0.5) * Math.PI) / 8;
                return (
                  <circle
                    key={i}
                    cx={oz + 420 + Math.cos(a) * 110 * split}
                    cy={480 + Math.sin(a) * 150 * split + 130 * split * split}
                    r={9 * (1 - split) + 2}
                    fill="#FFFFFF"
                  />
                );
              })}
            </g>
          ) : null}
          {f > 214 ? (
            <Bubbles frame={f} x0={oz + 340} x1={oz + 500} y0={ty + 40} y1={500} n={6} />
          ) : null}
          <Chip x={oz + 540} y={110} text="Diturunkan ke laut" frame={f} start={178} end={202} size={44} bg={O.deep} />
          <Chip x={oz + 540} y={110} text={String(year)} frame={f} start={204} size={84} bg={O.orange2} />
        </g>
        <rect x={oz + 60} y={30} width={960} height={820} rx={44} fill="none" stroke={O.ink} strokeWidth={8} />
      </g>
    </svg>
  );
};

// ---------------------------------------------------------------
// Adegan 5: garam menempel, waktu berjalan, satu panel diganti
// ---------------------------------------------------------------
export const SceneAging: React.FC<P> = ({frame}) => {
  const f = frame;
  const CX = 540;
  const CY = 610;
  const R = 210;
  const sc = interpolateColors(
    f,
    [0, 70, 150, 200],
    ["#CFF3FA", "#CFF3FA", "#B6CF9E", "#B6CF9E"]
  );
  const clockS = pop(f, 76, 12) * (1 - clamp(f, 150, 162));
  const tools = clamp(f, 158, 166) * (1 - clamp(f, 214, 226));
  const swing = Math.sin((f - 158) * 0.35) * 25;
  const shift = (f * 0.8) % 120;
  const newA = Math.PI + (3.5 * Math.PI) / 8;
  const glow = clamp(f, 212, 236);
  const corals = [
    {x: 130, k: 0, c: O.orange},
    {x: 250, k: 2, c: O.yellow},
    {x: 840, k: 1, c: O.pink},
    {x: 950, k: 0, c: O.teal},
  ];
  return (
    <svg width={1080} height={880} viewBox="0 0 1080 880">
      <defs>
        <linearGradient id="ag-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={O.sea2} />
          <stop offset="1" stopColor={O.sea} />
        </linearGradient>
        <clipPath id="ag-clip">
          <rect x={60} y={30} width={960} height={820} rx={44} />
        </clipPath>
      </defs>
      <g clipPath="url(#ag-clip)">
        <rect x={60} y={30} width={960} height={190} fill="#DFF3F8" />
        <rect x={60} y={220} width={960} height={630} fill="url(#ag-sea)" />
        <g transform={`translate(${shift} 0)`}>
          <path d={waveD(220)} stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>

        {/* matahari tropis */}
        <g transform={`translate(150 120) scale(${pop(f, 0, 14)})`}>
          <g transform={`rotate(${f * 0.8})`}>
            {Array.from({length: 12}, (_, i) => (
              <line key={i} x1={0} y1={-82} x2={0} y2={-104} stroke={O.orange} strokeWidth={9} strokeLinecap="round" transform={`rotate(${i * 30})`} />
            ))}
          </g>
          <circle r={64} fill={O.yellow} stroke={O.ink} strokeWidth={6} />
        </g>

        <Bubbles frame={f} x0={100} x1={980} y0={800} y1={250} n={10} op={0.7} />
        <Fish x={((f * 2.4 + 200) % 1300) - 150} y={400} s={0.8} f={f} />
        <Fish x={1200 - ((f * 1.8) % 1300)} y={520} s={0.7} dir={-1} c={O.pink} f={f} ph={2} />

        <path d="M 60 770 Q 300 750 540 770 T 1020 770 L 1020 850 L 60 850 Z" fill={O.sand} stroke={O.ink} strokeWidth={5} />
        {corals.map((c, i) => (
          <Coral key={i} x={c.x} y={800} kind={c.k} c={c.c} s={pop(f, 4 + i * 3, 12) * 0.95} f={f} ph={i} />
        ))}

        {/* kubah */}
        <path d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY} L ${CX + R} 765 L ${CX - R} 765 Z`} fill="#FFF1D6" />
        <rect x={450} y={715} width={180} height={14} rx={7} fill={O.orange} stroke={O.ink} strokeWidth={4} />
        <circle cx={CX} cy={520} r={18 + Math.sin(f / 6) * 2} fill={O.yellow} stroke={O.ink} strokeWidth={5} />
        {[CX - R, CX + R].map((x) => (
          <g key={x}>
            <line x1={x} y1={CY} x2={x} y2={765} stroke={O.ink} strokeWidth={34} />
            <line x1={x} y1={CY} x2={x} y2={765} stroke={sc} strokeWidth={22} />
          </g>
        ))}
        {Array.from({length: 8}, (_, i) => {
          const a0 = Math.PI + (i * Math.PI) / 8;
          const a1 = a0 + Math.PI / 8 + 0.02;
          const d = arcP(CX, CY, R, a0, a1);
          if (i === 3) {
            const out = easeOut(clamp(f, 160, 186));
            const inn = easeOut(clamp(f, 190, 214));
            return (
              <g key={i}>
                {f < 188 ? (
                  <g transform={`translate(0 ${-150 * out})`} opacity={1 - out}>
                    <path d={d} stroke={O.ink} strokeWidth={34} fill="none" />
                    <path d={d} stroke={sc} strokeWidth={22} fill="none" />
                  </g>
                ) : (
                  <g transform={`translate(0 ${-150 * (1 - inn)})`} opacity={clamp(f, 188, 194)}>
                    <path d={d} stroke={O.ink} strokeWidth={34} fill="none" />
                    <path d={d} stroke="#EFFDFF" strokeWidth={22} fill="none" />
                  </g>
                )}
              </g>
            );
          }
          return (
            <g key={i}>
              <path d={d} stroke={O.ink} strokeWidth={34} fill="none" />
              <path d={d} stroke={sc} strokeWidth={22} fill="none" />
            </g>
          );
        })}

        {/* lumut / karat tipis di kubah */}
        {Array.from({length: 9}, (_, i) => {
          const a = Math.PI + ((i + 0.5) * Math.PI) / 9;
          return (
            <circle key={i} cx={CX + (R + 4) * Math.cos(a)} cy={CY + (R + 4) * Math.sin(a)} r={9 + (i % 3) * 3} fill="#7BA05B" opacity={clamp(f, 80 + i * 6, 100 + i * 6) * 0.85} />
          );
        })}

        {/* kristal garam menempel */}
        {Array.from({length: 14}, (_, i) => {
          const st = 14 + i * 4;
          const t = easeOut(clamp(f, st, st + 34));
          const a = Math.PI + ((i + 0.5) * Math.PI) / 14;
          const xt = CX + (R + 24) * Math.cos(a);
          const yt = CY + (R + 24) * Math.sin(a);
          const x0 = 150 + ((i * 137) % 780);
          const x = x0 + (xt - x0) * t;
          const y = 230 + (yt - 230) * t;
          return (
            <rect key={i} x={-9} y={-9} width={18} height={18} rx={3} fill="#FFFFFF" stroke={O.ink} strokeWidth={3} opacity={clamp(f, st, st + 4)} transform={`translate(${x} ${y}) rotate(${(1 - t) * 200 + i * 12})`} />
          );
        })}

        {/* jam berputar */}
        {clockS > 0.01 ? (
          <g transform={`translate(880 125) scale(${clockS})`}>
            <circle r={62} fill="#FFFFFF" stroke={O.ink} strokeWidth={6} />
            {Array.from({length: 12}, (_, i) => (
              <line key={i} x1={0} y1={-52} x2={0} y2={-44} stroke={O.ink} strokeWidth={4} strokeLinecap="round" transform={`rotate(${i * 30})`} />
            ))}
            <line x1={0} y1={0} x2={0} y2={-44} stroke={O.orange2} strokeWidth={6} strokeLinecap="round" transform={`rotate(${(f - 76) * 20})`} />
            <line x1={0} y1={0} x2={0} y2={-28} stroke={O.ink} strokeWidth={8} strokeLinecap="round" transform={`rotate(${(f - 76) * 1.7})`} />
            <circle r={7} fill={O.ink} />
          </g>
        ) : null}

        {/* alat renovasi */}
        <g opacity={tools}>
          <g transform={`translate(850 520) rotate(${swing})`}>
            <rect x={-12} y={-110} width={24} height={190} rx={12} fill="#B8BFCC" stroke={O.ink} strokeWidth={5} />
            <circle cx={0} cy={-118} r={36} fill="#B8BFCC" stroke={O.ink} strokeWidth={5} />
            <circle cx={0} cy={-132} r={16} fill="#3FA9C9" stroke={O.ink} strokeWidth={4} />
          </g>
          <g transform={`translate(230 520) rotate(${-swing})`}>
            <rect x={-8} y={-10} width={16} height={150} rx={8} fill="#C98B4C" stroke={O.ink} strokeWidth={5} />
            <rect x={-50} y={-50} width={100} height={42} rx={8} fill="#B8BFCC" stroke={O.ink} strokeWidth={5} />
          </g>
        </g>

        {glow > 0 && glow < 1 ? (
          <g>
            <circle cx={CX + R * Math.cos(newA)} cy={CY + R * Math.sin(newA)} r={30 + 120 * glow} fill="none" stroke={O.yellow} strokeWidth={12 * (1 - glow)} opacity={1 - glow} />
            <Star x={CX + R * Math.cos(newA) - 60} y={CY + R * Math.sin(newA) - 50} s={0.8 * Math.sin(glow * Math.PI)} rot={f * 3} />
          </g>
        ) : null}
      </g>
      <rect x={60} y={30} width={960} height={820} rx={44} fill="none" stroke={O.ink} strokeWidth={8} />

      <Chip x={600} y={95} text="Air asin tropis" frame={f} start={16} end={72} size={44} bg={O.orange2} />
      <Chip x={540} y={95} text="Umur terbatas" frame={f} start={80} end={150} size={44} bg={O.deep} />
      <Chip x={540} y={95} text="Direnovasi" frame={f} start={158} end={220} size={46} bg={V.green2} />
      <Chip x={540} y={95} text="Puluhan tahun" frame={f} start={228} size={44} bg={O.deep} />
    </svg>
  );
};

// ---------------------------------------------------------------
// Adegan 6: pemandangan bawah laut dari balik jendela kubah
// ---------------------------------------------------------------
export const SceneView: React.FC<P> = ({frame}) => {
  const f = frame;
  const W = "M 160 640 L 160 340 A 380 280 0 0 1 920 340 L 920 640 Z";
  const rayX = 200 + 5 * f;
  const sweepX = -250 + 1300 * clamp(f, 88, 126);
  const steam = Math.sin(f / 5) * 6;
  const fishes = [0, 1, 2, 3, 4];
  const corals = [
    {x: 230, k: 0, c: O.orange},
    {x: 340, k: 1, c: O.pink},
    {x: 470, k: 2, c: O.yellow},
    {x: 620, k: 0, c: O.teal},
    {x: 740, k: 1, c: O.orange},
    {x: 850, k: 2, c: O.pink},
  ];
  return (
    <svg width={1080} height={880} viewBox="0 0 1080 880">
      <defs>
        <linearGradient id="vw-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={O.sea2} />
          <stop offset="1" stopColor={O.sea} />
        </linearGradient>
        <linearGradient id="vw-sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity={0} />
          <stop offset="0.5" stopColor="#FFFFFF" stopOpacity={0.7} />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
        </linearGradient>
        <clipPath id="vw-clip">
          <rect x={60} y={30} width={960} height={820} rx={44} />
        </clipPath>
        <clipPath id="vw-win">
          <path d={W} />
        </clipPath>
      </defs>
      <g clipPath="url(#vw-clip)">
        <rect x={60} y={30} width={960} height={820} fill="#FFE3B8" />
        <rect x={60} y={640} width={960} height={210} fill="#F4C98F" />

        <g clipPath="url(#vw-win)">
          <rect x={160} y={60} width={760} height={600} fill="url(#vw-sea)" />
          {[0, 1, 2].map((i) => {
            const x = 280 + i * 220;
            return (
              <path
                key={i}
                d={`M ${x} 60 L ${x + 60} 60 L ${x + 150} 650 L ${x - 60} 650 Z`}
                fill="#FFFFFF"
                opacity={0.14}
                transform={`rotate(${Math.sin(f / 30 + i) * 2} ${x} 60)`}
              />
            );
          })}
          <Bubbles frame={f} x0={200} x1={880} y0={640} y1={120} n={10} />
          <Ray x={rayX} y={260 + Math.sin(f / 14) * 12} s={0.7} f={f} />
          {fishes.map((i) => {
            const dir = i % 2 === 0 ? 1 : -1;
            const pos = (f * (1.6 + 0.4 * i) + i * 170) % 800;
            const x = dir === 1 ? 180 + pos : 940 - pos;
            const colors = [O.orange, O.yellow, O.pink, O.teal, O.orange];
            return <Fish key={i} x={x} y={340 + i * 52} s={0.75} dir={dir} c={colors[i]} f={f} ph={i} />;
          })}
          {corals.map((c, i) => (
            <Coral key={i} x={c.x} y={650} kind={c.k} c={c.c} s={1.1} f={f} ph={i} />
          ))}
          <g transform={`translate(${sweepX} 0) skewX(-20)`}>
            <rect x={0} y={40} width={120} height={620} fill="url(#vw-sweep)" opacity={sweepX > -250 && sweepX < 1050 ? 1 : 0} />
          </g>
        </g>
        <path d={W} fill="none" stroke={O.ink} strokeWidth={18} strokeLinejoin="round" />
        <path d={W} fill="none" stroke="#FFFFFF" strokeOpacity={0.7} strokeWidth={6} strokeLinejoin="round" />

        {/* meja makan */}
        <rect x={160} y={690} width={760} height={30} rx={15} fill={O.orange} stroke={O.ink} strokeWidth={6} />
        <rect x={500} y={720} width={80} height={130} fill={O.ink} />
        <ellipse cx={360} cy={688} rx={80} ry={16} fill="#FFFFFF" stroke={O.ink} strokeWidth={5} />
        <path d="M 310 684 A 50 40 0 0 1 410 684 Z" fill={O.orange2} stroke={O.ink} strokeWidth={5} strokeLinejoin="round" />
        <path d={`M 340 640 q ${steam} -20 0 -40 M 380 640 q ${-steam} -20 0 -40`} stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
        <path d="M 680 600 L 740 600 L 724 680 L 696 680 Z" fill={O.glass} stroke={O.ink} strokeWidth={5} strokeLinejoin="round" />
        <rect x={684} y={632} width={52} height={30} fill={O.sea2} opacity={0.8} />
        <rect x={700} y={680} width={20} height={10} fill={O.ink} />

        <Star x={250} y={120} s={pop(f, 30, 12)} rot={f * 3} />
        <Star x={830} y={110} s={pop(f, 36, 12)} rot={-f * 3} />
        <Star x={540} y={70} s={pop(f, 42, 12)} rot={f * 2} />
      </g>
      <rect x={60} y={30} width={960} height={820} rx={44} fill="none" stroke={O.ink} strokeWidth={8} />

      <Chip x={540} y={90} text="Unik banget!" frame={f} start={14} end={74} size={54} bg={O.orange2} />
      <Chip x={540} y={90} text="Bening!" frame={f} start={96} size={56} bg={O.deep} />
    </svg>
  );
};

// ---------------------------------------------------------------
// Adegan 7: ajakan ikuti channel
// ---------------------------------------------------------------
const IconTree: React.FC = () => (
  <g>
    <rect x={-10} y={10} width={20} height={70} fill="#9C6B3F" stroke={O.ink} strokeWidth={4} />
    <circle cx={0} cy={-20} r={62} fill={V.green} stroke={O.ink} strokeWidth={5} />
    <rect x={-34} y={-22} width={68} height={46} fill={O.orange} stroke={O.ink} strokeWidth={4} />
    <path d="M -44 -22 L 0 -58 L 44 -22 Z" fill={O.orange2} stroke={O.ink} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-9} y={0} width={18} height={24} rx={4} fill="#FFFFFF" stroke={O.ink} strokeWidth={3} />
  </g>
);

const IconDome: React.FC = () => (
  <g>
    <path d="M -70 50 A 70 70 0 0 1 70 50 Z" fill={O.glass} stroke={O.ink} strokeWidth={5} strokeLinejoin="round" />
    <ellipse cx={-6} cy={24} rx={18} ry={11} fill={O.orange} stroke={O.ink} strokeWidth={3} />
    <path d="M 12 24 L 28 14 L 28 34 Z" fill={O.orange} stroke={O.ink} strokeWidth={3} strokeLinejoin="round" />
    <rect x={-90} y={50} width={180} height={18} rx={8} fill={O.sand} stroke={O.ink} strokeWidth={4} />
    <path d="M -90 82 q 22 -14 45 0 t 45 0 t 45 0 t 45 0" stroke={O.sea} strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);

const IconHouse: React.FC = () => (
  <g>
    <rect x={-44} y={-10} width={88} height={56} fill="#FFE3B8" stroke={O.ink} strokeWidth={4} />
    <path d="M -58 -10 L 0 -56 L 58 -10 Z" fill={O.pink} stroke={O.ink} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-14} y={8} width={28} height={28} fill={O.glass} stroke={O.ink} strokeWidth={3} />
    <rect x={-62} y={46} width={124} height={14} rx={6} fill={O.orange} stroke={O.ink} strokeWidth={4} />
    <path d="M -90 78 q 22 -18 45 0 t 45 0 t 45 0 t 45 0" stroke={O.sea} strokeWidth={7} fill="none" strokeLinecap="round" />
  </g>
);

export const SceneFollow: React.FC<P> = ({frame}) => {
  const f = frame;
  const cards = [
    {x: 250, name: "Rumah pohon", Icon: IconTree},
    {x: 540, name: "Bawah laut", Icon: IconDome},
    {x: 830, name: "Rumah apung", Icon: IconHouse},
  ];
  const tap = clamp(f, 120, 126) * (1 - clamp(f, 126, 134));
  const followed = f >= 126;
  const hE = easeOut(clamp(f, 100, 120));
  const handX = 900 - 190 * hE;
  const handY = 820 - 130 * hE + 14 * tap;
  const handOp = 1 - clamp(f, 160, 172);
  const pillS = pop(f, 88, 14) * (1 - 0.08 * tap);
  const burst = clamp(f, 126, 148);
  const bellOn = clamp(f, 140, 146);
  const bellSwing = Math.sin((f - 140) * 0.5) * 18 * bellOn;
  return (
    <svg width={1080} height={880} viewBox="0 0 1080 880">
      {cards.map((c, i) => {
        const st = 12 + i * 14;
        const s = pop(f, st, 16);
        const bob = Math.sin((f + i * 14) / 9) * 6;
        return (
          <g key={i} transform={`translate(${c.x} ${230 + bob}) scale(${s})`}>
            <rect x={-115} y={-115} width={230} height={230} rx={36} fill="#FFFFFF" stroke={O.ink} strokeWidth={6} />
            <g transform="translate(0 -6) scale(0.95)">
              <c.Icon />
            </g>
          </g>
        );
      })}
      {cards.map((c, i) => (
        <Chip key={i} x={c.x} y={395} text={c.name} frame={f} start={26 + i * 14} size={32} bg={i === 1 ? O.deep : V.green2} />
      ))}

      {/* avatar channel */}
      <g transform={`translate(360 650) scale(${pop(f, 80, 14)})`}>
        <circle r={76} fill={O.orange} stroke={O.ink} strokeWidth={6} />
        <path d="M -44 22 A 44 44 0 0 1 44 22 Z" fill="#FFFFFF" stroke={O.ink} strokeWidth={4} strokeLinejoin="round" />
        <path d="M -52 40 q 13 -12 26 0 t 26 0 t 26 0 t 26 0" stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>

      {/* tombol ikuti */}
      {burst > 0 && burst < 1
        ? Array.from({length: 12}, (_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return (
              <line key={i} x1={700 + Math.cos(a) * (150 + 50 * burst)} y1={650 + Math.sin(a) * (70 + 50 * burst)} x2={700 + Math.cos(a) * (170 + 90 * burst)} y2={650 + Math.sin(a) * (86 + 90 * burst)} stroke={O.yellow} strokeWidth={9} strokeLinecap="round" opacity={1 - burst} />
            );
          })
        : null}
      <g transform={`translate(700 650) scale(${pillS})`}>
        <rect x={-150} y={-50} width={300} height={100} rx={50} fill={followed ? V.green : O.orange2} stroke={O.ink} strokeWidth={6} />
        <text x={0} y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill="#FFFFFF">
          {followed ? "DIIKUTI" : "IKUTI"}
        </text>
      </g>

      {/* tangan menekan */}
      <g opacity={handOp} transform={`translate(${handX} ${handY}) rotate(-20)`}>
        <rect x={-16} y={-10} width={32} height={90} rx={16} fill={V.skin} stroke={O.ink} strokeWidth={5} />
        <rect x={-40} y={70} width={80} height={70} rx={24} fill={V.skin} stroke={O.ink} strokeWidth={5} />
      </g>

      {/* lonceng notifikasi */}
      {f >= 140 ? (
        <g transform={`translate(910 500) rotate(${bellSwing} 0 -40)`} opacity={bellOn}>
          <path d="M -34 20 Q -34 -34 0 -40 Q 34 -34 34 20 L 44 34 L -44 34 Z" fill={O.yellow} stroke={O.ink} strokeWidth={5} strokeLinejoin="round" />
          <circle cx={0} cy={46} r={9} fill={O.ink} />
          <circle cx={28} cy={-30} r={16} fill={V.red} stroke="#FFFFFF" strokeWidth={4} />
          <text x={28} y={-24} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill="#FFFFFF">
            1
          </text>
        </g>
      ) : null}
      {f > 150 ? (
        <>
          <Star x={560} y={560} s={pop(f, 150, 12)} rot={f * 3} />
          <Star x={860} y={760} s={pop(f, 158, 12)} rot={-f * 3} />
          <Star x={200} y={560} s={pop(f, 166, 12)} rot={f * 2} />
        </>
      ) : null}
    </svg>
  );
};
