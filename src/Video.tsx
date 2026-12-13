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
import {C, FONT, pop} from "./shared";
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
};

const KINDS: Record<string, React.FC<{frame: number}>> = {
  intro: Scene1,
  spin: Scene2,
  prep: Scene3,
  weave: Scene4,
  finish: Scene5,
  outro: Scene6,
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

const SceneView: React.FC<{
  scene: SceneData;
  fps: number;
  dur: number;
  lead: number;
}> = ({scene, fps, dur, lead}) => {
  const raw = useCurrentFrame();
  const frame = Math.max(0, raw - lead);
  const vf = Math.max(0, raw - lead + (scene.pre ?? 0));
  const Comp = KINDS[scene.kind] ?? Scene1;
  const cam = camFor(scene.cam ?? "zoomIn", Math.min(1, vf / dur));
  return (
    <AbsoluteFill
      style={{
        backgroundColor: scene.bg,
        ...enterStyle(scene.enter ?? "", raw, lead),
      }}
    >
      <BgShapes frame={vf} x={cam.x} y={cam.y} />
      <KineticTitle
        text={scene.text}
        frame={vf}
        start={scene.labelAt ?? 2}
        size={scene.size ?? 84}
        hl={scene.hl ?? []}
      />
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 590,
          width: 880,
          height: 560,
          transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.s})`,
          transformOrigin: `${cam.ox}% ${cam.oy}%`,
        }}
      >
        <Comp frame={vf} />
      </div>
      <Captions
        chunks={scene.captions ?? []}
        frame={frame}
        dur={dur}
        fps={fps}
        cta={scene.cta}
      />
    </AbsoluteFill>
  );
};

export const Video: React.FC = () => {
  const {fps} = useVideoConfig();
  const scenes = data.scenes as unknown as SceneData[];
  const sfx = (data as unknown as {sfx?: SfxData[]}).sfx ?? [];
  let from = 0;
  return (
    <AbsoluteFill style={{backgroundColor: C.cream}}>
      {scenes.map((s, i) => {
        const dur = Math.round(s.seconds * fps);
        const lead = i > 0 && s.enter ? T : 0;
        const el = (
          <Sequence key={i} from={from - lead} durationInFrames={dur + lead}>
            <SceneView scene={s} fps={fps} dur={dur} lead={lead} />
          </Sequence>
        );
        from += dur;
        return el;
      })}
      {data.voiceover ? (
        <Sequence from={Math.round(fps * 0.5)}>
          <Audio src={staticFile(data.voiceover)} />
        </Sequence>
      ) : null}
      {data.music ? (
        <Audio src={staticFile(data.music)} volume={0.15} loop />
      ) : null}
      <SfxLayer list={sfx} />
    </AbsoluteFill>
  );
};
