import React from "react";
import { LottieAnimation } from "../components/LottieAnimation/LottieAnimation";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const LottieAnimationPage: React.FC = () => (
  <ShowcaseLayout
    title="LottieAnimation Component"
    description="A component for rendering Lottie animations."
    code={`<LottieAnimation src=\"/lottie/sample.json\" />`}
  >
    <LottieAnimation src="/lottie/sample.json" />
  </ShowcaseLayout>
);

export default LottieAnimationPage;
