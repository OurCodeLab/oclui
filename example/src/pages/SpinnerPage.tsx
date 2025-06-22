import React from "react";
import { Spinner } from "../components/Spinner/Spinner";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const SpinnerPage: React.FC = () => (
  <ShowcaseLayout
    title="Spinner Component"
    description="A loading spinner indicator."
    code={`<Spinner />`}
  >
    <Spinner />
  </ShowcaseLayout>
);

export default SpinnerPage;
