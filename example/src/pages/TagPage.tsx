import React from "react";
import { Tag } from "../components/Tag/Tag";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const TagPage: React.FC = () => (
  <ShowcaseLayout
    title="Tag Component"
    description="A tag for labeling content."
    code={`<Tag>Example Tag</Tag>`}
  >
    <Tag>Example Tag</Tag>
  </ShowcaseLayout>
);

export default TagPage;
