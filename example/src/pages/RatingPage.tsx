import React from "react";
import { Rating } from "../components/Rating/Rating";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const RatingPage: React.FC = () => (
  <ShowcaseLayout
    title="Rating Component"
    description="A star rating component."
    code={`<Rating value={3} max={5} onChange={() => {}} />`}
  >
    <Rating value={3} max={5} onChange={() => {}} />
  </ShowcaseLayout>
);

export default RatingPage;
