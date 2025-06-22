import React from "react";
import { Button } from "../components/Button/Button";
import "../components/Button/Button.css";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const ButtonPage: React.FC = () => (
  <ShowcaseLayout
    title="Button Component"
    description="A modern, accessible button with multiple styles."
    code={`<Button>Default Button</Button>
<Button className="oclui-btn-primary">Primary</Button>
<Button className="oclui-btn-secondary">Secondary</Button>
<Button className="oclui-btn-danger">Danger</Button>`}
  >
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      <Button>Default Button</Button>
      <Button className="oclui-btn-primary">Primary</Button>
      <Button className="oclui-btn-secondary">Secondary</Button>
      <Button className="oclui-btn-danger">Danger</Button>
    </div>
  </ShowcaseLayout>
);

export default ButtonPage;
