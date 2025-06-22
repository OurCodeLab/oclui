import React from "react";
import { SkeletonLoader } from "../components/SkeletonLoader/SkeletonLoader";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const SkeletonLoaderPage: React.FC = () => (
  <ShowcaseLayout
    title="SkeletonLoader Component"
    description="A skeleton loader for content placeholders."
    code={`<SkeletonLoader />`}
  >
    <SkeletonLoader />
  </ShowcaseLayout>
);

export default SkeletonLoaderPage;
