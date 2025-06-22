import React from "react";
import { ColorPicker } from "../components/ColorPicker/ColorPicker";
import "../components/ColorPicker/ColorPicker.css";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const ColorPickerPage: React.FC = () => (
  <ShowcaseLayout
    title="ColorPicker Component"
    description="A simple color picker input."
    code={`<ColorPicker />`}
  >
    <ColorPicker />
  </ShowcaseLayout>
);

export default ColorPickerPage;
