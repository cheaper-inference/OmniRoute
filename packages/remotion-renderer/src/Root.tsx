import { Composition } from "remotion";
import { KineticText } from "./compositions/KineticText";
import { LowerThird } from "./compositions/LowerThird";
import { TitleCard } from "./compositions/TitleCard";
import { defaultTemplateProps } from "./compositions/props";

// Composition ids double as the OmniRoute model ids (remotion/<id>).
// The server overrides width/height/fps/duration per request.
export const RemotionRoot = () => (
  <>
    <Composition
      id="title-card"
      component={TitleCard}
      width={1280}
      height={720}
      fps={30}
      durationInFrames={150}
      defaultProps={defaultTemplateProps}
    />
    <Composition
      id="kinetic-text"
      component={KineticText}
      width={1280}
      height={720}
      fps={30}
      durationInFrames={150}
      defaultProps={defaultTemplateProps}
    />
    <Composition
      id="lower-third"
      component={LowerThird}
      width={1280}
      height={720}
      fps={30}
      durationInFrames={150}
      defaultProps={defaultTemplateProps}
    />
  </>
);
