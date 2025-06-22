import React from "react";
import { BackToTopButton } from "../components/BackToTopButton/BackToTopButton";
import "../components/BackToTopButton/BackToTopButton.css";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const BackToTopButtonPage: React.FC = () => (
  <ShowcaseLayout
    title="BackToTopButton Component"
    description="A floating button to quickly scroll back to the top of the page."
    code={`<BackToTopButton />`}
  >
    <div style={{ height: 600, background: '#232946', borderRadius: 8, marginBottom: 32 }}>
      <p style={{ padding: 24 }}>Scroll down to see the button appear.</p>
    </div>
    <BackToTopButton />
  </ShowcaseLayout>
);

export default BackToTopButtonPage;
