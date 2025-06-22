import React from "react";
import { FloatingActionButton } from "../components/FloatingActionButton/FloatingActionButton";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const FloatingActionButtonPage: React.FC = () => (
  <ShowcaseLayout
    title="FloatingActionButton Component"
    description="A floating action button for primary actions."
    code={`<FloatingActionButton icon="+" onClick={() => alert('Clicked!')} />`}
  >
    <FloatingActionButton icon="+" onClick={() => alert('Clicked!')} />
  </ShowcaseLayout>
);

export default FloatingActionButtonPage;
