import React from "react";
import { Drawer } from "../components/Drawer/Drawer";
import "../components/Drawer/Drawer.css";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const DrawerPage: React.FC = () => (
  <ShowcaseLayout
    title="Drawer Component"
    description="A sliding drawer panel for additional content."
    code={`<Drawer open={true} onClose={() => {}}>Drawer Content</Drawer>`}
  >
    <Drawer open={true} onClose={() => {}}>Drawer Content</Drawer>
  </ShowcaseLayout>
);

export default DrawerPage;
