import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  Series,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import data from './data.json';

export type SceneData = {
  text: string;
  seconds: number;
  bg?: string[];
  video?: string;
  image?: string;
  sfx?: string;
  size?: number;
};

type SoundData = {
  file: string;
  at: number;
  volume?: number;
};

type Config = {
  credit?: string;
  music?: string;
  voiceover?: string;
  sounds?: SoundData[];
  scenes: SceneData[];
};

const config = data as unknown as Config;

const SceneView: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const fade = interpolate(
    frame,
    [0, 8, durationInFrames - 8, durationInFrames],
    [0, 1, 1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );
  const zoom = interpolate(frame, [0, durationInFrames], [1, 1.08]);

  const [c1, c2] = scene.bg ?? ['#111827', '#374151'];
  const hasMedia = Boolean(scene.video || scene.image);
  const words = scene.text.split(' ');

  return (
    <AbsoluteFill style={{opacity: fade}}>
      <AbsoluteFill
        style={{
          background: `linear-gradient(160deg, ${c1}, ${c2})`,
          transform: `scale(${zoom})`,
        }}
      />
      {scene.video ? (
        <OffthreadVideo
          src={staticFile(scene.video)}
          muted
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
      ) : null}
      {scene.image ? (
        <Img
          src={staticFile(scene.image)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${zoom})`,
          }}
        />
      ) : null}
      {hasMedia ? (
        <AbsoluteFill style={{backgroundColor: 'rgba(0,0,0,0.45)'}} />
      ) : null}

      {scene.sfx ? <Audio src={staticFile(scene.sfx)} volume={0.8} /> : null}

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '250px 120px 400px 80px',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0 24px',
            fontFamily: 'Arial, Helvetica, sans-serif',
            fontWeight: 800,
            fontSize: scene.size ?? 90,
            lineHeight: 1.25,
            color: 'white',
            textAlign: 'center',
            textShadow: '0 6px 24px rgba(0,0,0,0.45)',
          }}
        >
          {words.map((word, i) => {
            const p = spring({
              frame: frame - i * 4,
              fps,
              config: {damping: 200},
            });
            return (
              <span
                key={i}
                style={{
                  opacity: p,
                  transform: `translateY(${interpolate(p, [0, 1], [50, 0])}px)`,
                  display: 'inline-block',
                }}
              >
                {word}
              </span>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
      <Series>
        {config.scenes.map((scene, i) => (
          <Series.Sequence
            key={i}
            durationInFrames={Math.max(1, Math.round(scene.seconds * fps))}
          >
            <SceneView scene={scene} />
          </Series.Sequence>
        ))}
      </Series>

      {(config.sounds ?? []).map((s, i) => (
        <Sequence key={i} from={Math.round(s.at * fps)} layout="none">
          <Audio src={staticFile(s.file)} volume={s.volume ?? 0.8} />
        </Sequence>
      ))}

      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: 10,
          width: `${(frame / durationInFrames) * 100}%`,
          backgroundColor: 'rgba(255,255,255,0.85)',
        }}
      />

      {config.credit ? (
        <div
          style={{
            position: 'absolute',
            bottom: 420,
            width: '100%',
            textAlign: 'center',
            fontFamily: 'Arial, Helvetica, sans-serif',
            fontSize: 38,
            color: 'rgba(255,255,255,0.8)',
          }}
        >
          {config.credit}
        </div>
      ) : null}

      {config.music ? (
        <Audio src={staticFile(config.music)} volume={0.4} />
      ) : null}

      {config.voiceover ? (
        <Audio src={staticFile(config.voiceover)} volume={1} />
      ) : null}
    </AbsoluteFill>
  );
};
