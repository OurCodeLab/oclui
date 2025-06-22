import React from "react";
import { InfiniteScroll } from "../components/InfiniteScroll/InfiniteScroll";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const InfiniteScrollPage: React.FC = () => (
  <ShowcaseLayout
    title="InfiniteScroll Component"
    description="A component for infinite scrolling lists."
    code={`<InfiniteScroll loadMore={() => {}}>...</InfiniteScroll>`}
  >
    <InfiniteScroll onLoadMore={() => {}} hasMore={true}>
      <div>Item 1</div>
      <div>Item 2</div>
    </InfiniteScroll>
  </ShowcaseLayout>
);

export default InfiniteScrollPage;
