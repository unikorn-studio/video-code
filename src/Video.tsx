import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import data from "./data.json";
import {C, FONT, clamp, pop} from "./shared";
import {
  BgShapes,
  KineticTitle,
  SfxLayer,
  SfxData,
  camFor,
  enterStyle,
} from "./Fx";
import {Scene1, Scene2, Scene3} from "./ScenesA";
import {Scene4, Scene5, Scene6} from "./ScenesB";
import {SceneHook, SceneSwiss, SceneBurrs, SceneScope} from "./ScenesC";
import {
  SceneHooks,
  SceneNylon,
  SceneLock,
  SceneUses,
  SceneIdea,
} from "./ScenesD";
import {SceneDine, SceneWhere, SceneDome} from "./ScenesE";
import {
  SceneBuild,
  SceneAging,
  SceneView as SceneWindow,
  SceneFollow,
} from "./ScenesF";
import {Blobs, V} from "./Parts";

type SceneData = {
  kind: string;
  text: string;
  seconds: number;
  bg: string;
  size?: number;
  captions?: string[];
  cta?: string;
  hl?: string[];
  cam?: string;
  enter?: string;
  labelAt?: number;
  pre?: number;
  full?: boolean;
  blobs?: boolean;
};

type Cap = {a: number; b: number; t: string};

const KINDS: Record<string, React.FC<{frame: number}>> = {
  intro: Scene1,
  spin: Scene2,
  prep: Scene3,
  weave: Scene4,
  finish: Scene5,
  outro: Scene6,
  hook: SceneHook,
  swiss: SceneSwiss,
  burrs: SceneBurrs,
  scope: SceneScope,
  hooks: SceneHooks,
  nylon: SceneNylon,
  lock: SceneLock,
  uses: SceneUses,
  idea: SceneIdea,
  dine: SceneDine,
  where: SceneWhere,
  dome: SceneDome,
  build: SceneBuild,
  aging: SceneAging,
  view: SceneWindow,
  follow: SceneFollow,
};

const T = 12;

const box: React.CSSProperties = {
  position: "absolute",
  left: 60,
  width: 880,
  bottom: 400,
  boxSizing: "border-box",
  textAlign: "center",
  fontSize: 66,
  lineHeight: 1.25,
  fontWeight: 900,
  fontFamily: FONT,
  padding: "20px 28px",
  borderRadius: 40,
  background: "rgba(255,255,255,0.92)",
  color: C.dark,
};

// Subtitle lama (dibagi per adegan, dipakai video-video sebelumnya)
const Captions: React.FC<{
  chunks: string[];
  frame: number;
  dur: number;
  fps: number;
  cta?: string;
}> = ({chunks, frame, dur, fps, cta}) => {
  const begin = Math.round(fps * 0.3);
  const tail = Math.round(cta ? fps * 1.7 : fps * 0.3);
  const span = Math.max(1, dur - tail - begin);
  if (cta && frame >= dur - tail) {
    const s = pop(frame, dur - tail, 10) * (1 + 0.03 * Math.sin(frame / 4));
    return (
      <div
        style={{
          ...box,
          background: C.coral,
          color: "#FFFFFF",
          transform: `scale(${s})`,
        }}
      >
        {cta}
      </div>
    );
  }
  if (frame < begin || chunks.length === 0) return null;
  const t = Math.min(0.9999, (frame - begin) / span);
  const weights = chunks.map((c) => c.split(" ").length);
  const total = weights.reduce((a, b) => a + b, 0);
  let acc = 0;
  let idx = chunks.length - 1;
  let local = 1;
  for (let i = 0; i < chunks.length; i++) {
    const s = acc / total;
    const e = (acc + weights[i]) / total;
    if (t >= s && t < e) {
      idx = i;
      local = (t - s) / (e - s);
      break;
    }
    acc += weights[i];
  }
  const words = chunks[idx].split(" ");
  const active = Math.min(words.length - 1, Math.floor(local * words.length));
  return (
    <div style={box}>
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <span
            style={{
              display: "inline-block",
              background: i === active ? C.yellow : "transparent",
              borderRadius: 14,
              padding: "0 8px",
              transform: i === active ? "scale(1.08)" : "scale(1)",
            }}
          >
            {w}
          </span>{" "}
        </React.Fragment>
      ))}
    </div>
  );
};

// Subtitle baru: waktu mengikuti file subtitle (detik suara), sorot kata
// berjalan mengikuti suara. Di akhir tampil ajakan (CTA).
const TimedCaptions: React.FC<{
  caps: Cap[];
  offset: number;
  cta?: string;
  ctaAt?: number;
}> = ({caps, offset, cta, ctaAt}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const now = frame / fps;
  if (cta && ctaAt !== undefined && now >= ctaAt) {
    const f = Math.round((now - ctaAt) * fps);
    const s = pop(f, 0, 10) * (1 + 0.03 * Math.sin(f / 4));
    return (
      <div
        style={{
          ...box,
          background: V.orange2,
          color: "#FFFFFF",
          transform: `scale(${s})`,
        }}
      >
        {cta}
      </div>
    );
  }
  const t = now - offset;
  let idx = -1;
  for (let i = 0; i < caps.length; i++) {
    if (t >= caps[i].a - 0.08) idx = i;
  }
  if (idx < 0) return null;
  const c = caps[idx];
  // bertahan sedikit setelah kata terakhir, lalu memudar halus
  const fadeEnd = c.b + 0.7;
  if (t > fadeEnd) return null;
  const out = clamp(t, fadeEnd - 0.2, fadeEnd, 1, 0);
  const words = c.t.split(" ");
  const weights = words.map((w) => w.length + 1);
  const total = weights.reduce((a, b) => a + b, 0);
  const local = Math.min(
    0.9999,
    Math.max(0, (t - c.a) / Math.max(0.1, c.b - c.a))
  );
  let acc = 0;
  let active = words.length - 1;
  for (let i = 0; i < words.length; i++) {
    acc += weights[i];
    if (local < acc / total) {
      active = i;
      break;
    }
  }
  const enter = clamp((t - (c.a - 0.08)) * fps, 0, 6);
  return (
    <div
      style={{
        ...box,
        opacity: enter * out,
        transform: `scale(${0.94 + 0.06 * enter})`,
      }}
    >
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <span
            style={{
              display: "inline-block",
              background: i === active ? C.yellow : "transparent",
              borderRadius: 14,
              padding: "0 8px",
              transform: i === active ? "scale(1.08)" : "scale(1)",
            }}
          >
            {w}
          </span>{" "}
        </React.Fragment>
      ))}
    </div>
  );
};

// Judul adegan baru: muncul utuh satu baris (tidak kata per kata), kata
// penting diberi stabilo kuning yang menyapu. Ukuran huruf otomatis
// mengecil bila judul terlalu panjang agar tidak turun ke baris kedua.
const BlockTitle: React.FC<{
  text: string;
  frame: number;
  start: number;
  size: number;
  hl: string[];
}> = ({text, frame, start, size, hl}) => {
  const p = clamp(frame, start, start + 8);
  const mark = clamp(frame, start + 8, start + 26);
  const words = text.split(" ");
  const fit = Math.min(size, Math.floor(860 / (text.length * 0.66)));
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
        fontSize: fit,
        lineHeight: 1.15,
        opacity: p,
        transform: `translateY(${(1 - p) * 28}px) scale(${0.96 + 0.04 * p})`,
      }}
    >
      {words.map((w, i) => {
        const on = hl.includes(w);
        return (
          <React.Fragment key={i}>
            <span
              style={{
                display: "inline-block",
                position: "relative",
                padding: "0 6px",
                color: on ? V.orange2 : C.dark,
              }}
            >
              {on ? (
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    bottom: 4,
                    height: "34%",
                    width: `${mark * 100}%`,
                    background: "rgba(255,201,60,0.55)",
                    borderRadius: 8,
                    zIndex: -1,
                  }}
                />
              ) : null}
              {w}
            </span>{" "}
          </React.Fragment>
        );
      })}
    </div>
  );
};

const SceneFrame: React.FC<{
  scene: SceneData;
  fps: number;
  dur: number;
  lead: number;
  timed: boolean;
}> = ({scene, fps, dur, lead, timed}) => {
  const raw = useCurrentFrame();
  const frame = Math.max(0, raw - lead);
  const vf = Math.max(0, raw - lead + (scene.pre ?? 0));
  const Comp = KINDS[scene.kind] ?? Scene1;
  const cam = camFor(scene.cam ?? "zoomIn", Math.min(1, vf / dur));
  const area: React.CSSProperties = scene.full
    ? {left: 0, top: 400, width: 1080, height: 880}
    : {left: 60, top: 590, width: 880, height: 560};
  return (
    <AbsoluteFill
      style={{
        backgroundColor: scene.bg,
        ...enterStyle(scene.enter ?? "", raw, lead),
      }}
    >
      {scene.blobs ? (
        <Blobs frame={vf} x={cam.x} y={cam.y} />
      ) : (
        <BgShapes frame={vf} x={cam.x} y={cam.y} />
      )}
      {scene.full ? (
        <BlockTitle
          text={scene.text}
          frame={vf}
          start={scene.labelAt ?? 2}
          size={scene.size ?? 84}
          hl={scene.hl ?? []}
        />
      ) : (
        <KineticTitle
          text={scene.text}
          frame={vf}
          start={scene.labelAt ?? 2}
          size={scene.size ?? 84}
          hl={scene.hl ?? []}
        />
      )}
      <div
        style={{
          position: "absolute",
          ...area,
          transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.s})`,
          transformOrigin: `${cam.ox}% ${cam.oy}%`,
        }}
      >
        <Comp frame={vf} />
      </div>
      {timed ? null : (
        <Captions
          chunks={scene.captions ?? []}
          frame={frame}
          dur={dur}
          fps={fps}
          cta={scene.cta}
        />
      )}
    </AbsoluteFill>
  );
};

export const Video: React.FC = () => {
  const {fps} = useVideoConfig();
  const meta = data as unknown as {
    scenes: SceneData[];
    sfx?: SfxData[];
    captions?: Cap[];
    voiceStart?: number;
    cta?: string;
    ctaAt?: number;
    musicVolume?: number;
    ambient?: string;
    ambientVolume?: number;
  };
  const scenes = meta.scenes;
  const sfx = meta.sfx ?? [];
  const caps = meta.captions;
  const timed = Array.isArray(caps) && caps.length > 0;
  const voiceStart = meta.voiceStart ?? 0.5;
  let from = 0;
  return (
    <AbsoluteFill style={{backgroundColor: C.cream}}>
      {scenes.map((s, i) => {
        const dur = Math.round(s.seconds * fps);
        const lead = i > 0 && s.enter ? T : 0;
        const el = (
          <Sequence key={i} from={from - lead} durationInFrames={dur + lead}>
            <SceneFrame
              scene={s}
              fps={fps}
              dur={dur}
              lead={lead}
              timed={timed}
            />
          </Sequence>
        );
        from += dur;
        return el;
      })}
      {timed ? (
        <TimedCaptions
          caps={caps as Cap[]}
          offset={voiceStart}
          cta={meta.cta}
          ctaAt={meta.ctaAt}
        />
      ) : null}
      {data.voiceover ? (
        <Sequence from={Math.round(fps * voiceStart)}>
          <Audio src={staticFile(data.voiceover)} />
        </Sequence>
      ) : null}
      {data.music ? (
        <Audio
          src={staticFile(data.music)}
          volume={meta.musicVolume ?? 0.15}
          loop
        />
      ) : null}
      {meta.ambient ? (
        <Audio
          src={staticFile(meta.ambient)}
          volume={meta.ambientVolume ?? 0.1}
          loop
        />
      ) : null}
      <SfxLayer list={sfx} />
    </AbsoluteFill>
  );
};
