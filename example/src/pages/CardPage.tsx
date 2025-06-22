import React from "react";
import { Card } from "../components/Card/Card";
import "../components/Card/Card.css";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const CardPage: React.FC = () => (
  <ShowcaseLayout
    title="Card Component"
    description="A flexible card container for content."
    code={`<Card title=\"Card Title\">Card content goes here.</Card>`}
  >
    <Card title="Card Title">Card content goes here.</Card>
  </ShowcaseLayout>
);

export default CardPage;
