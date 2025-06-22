import React from "react";
import { Slider } from "../components/Slider/Slider";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const SliderPage: React.FC = () => (
  <ShowcaseLayout
    title="Slider Component"
    description="A slider input for selecting a value."
    code={`<Slider value={50} min={0} max={100} onChange={() => {}} />`}
  >
    <Slider value={50} min={0} max={100} onChange={() => {}} />
  </ShowcaseLayout>
);

export default SliderPage;
