import React from "react";
import { Pagination } from "../components/Pagination/Pagination";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const PaginationPage: React.FC = () => (
  <ShowcaseLayout
    title="Pagination Component"
    description="A pagination control for navigating pages."
    code={`<Pagination page={1} pageCount={10} onPageChange={() => {}} />`}
  >
    <Pagination page={1} pageCount={10} onPageChange={() => {}} />
  </ShowcaseLayout>
);

export default PaginationPage;
