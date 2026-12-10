import React from 'react';
import {Composition} from 'remotion';
import {Video, SceneData} from './Video';
import data from './data.json';

const totalFrames = (): number => {
  const scenes = data.scenes as SceneData[];
  return scenes.reduce(
    (sum, s) => sum + Math.max(1, Math.round(s.seconds * data.fps)),
    0
  );
};

export const Root: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={Video}
      durationInFrames={totalFrames()}
      fps={data.fps}
      width={data.width}
      height={data.height}
    />
  );
};
