import "./index.css";
import { MyComposition } from "./Composition";
import { TrollHookComposition } from "./TrollHook";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <TrollHookComposition />
    </>
  );
};
