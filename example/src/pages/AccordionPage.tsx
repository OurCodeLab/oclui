import React from "react";
import { Accordion } from "../components/Accordion/Accordion";
import "../components/Accordion/Accordion.css";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const items = [
  { title: "Section 1", content: "Content for section 1." },
  { title: "Section 2", content: "Content for section 2." },
];

const AccordionPage: React.FC = () => (
  <ShowcaseLayout
    title="Accordion Component"
    description="A collapsible accordion for showing and hiding content."
    code={`<Accordion items={items} />`}
  >
    <Accordion items={items} />
  </ShowcaseLayout>
);

export default AccordionPage;
