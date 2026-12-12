import React from "react";
import {Composition} from "remotion";
import {Video} from "./Video";
import data from "./data.json";

export const Root: React.FC = () => {
  const total = data.scenes.reduce(
    (a, s) => a + Math.round(s.seconds * data.fps),
    0
  );
  return (
    <Composition
      id="Main"
      component={Video}
      durationInFrames={total}
      fps={data.fps}
      width={data.width}
      height={data.height}
    />
  );
};
