import "./index.css";
import { Composition } from "remotion";
import { DynamicKundli } from "./compositions/DynamicKundli";
import { SadeSatiKundli } from "./compositions/SadeSatiKundli";
import { GajakesariKundli } from "./compositions/GajakesariKundli";
import { KaalSarpKundli } from "./compositions/KaalSarpKundli";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DynamicKundli"
        component={DynamicKundli}
        durationInFrames={616}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SadeSatiKundli"
        component={SadeSatiKundli}
        durationInFrames={514}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GajakesariKundli"
        component={GajakesariKundli}
        durationInFrames={643}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="KaalSarpKundli"
        component={KaalSarpKundli}
        durationInFrames={592}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
