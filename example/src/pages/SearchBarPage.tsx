import React from "react";
import { SearchBar } from "../components/SearchBar/SearchBar";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const SearchBarPage: React.FC = () => (
  <ShowcaseLayout
    title="SearchBar Component"
    description="A search bar input."
    code={`<SearchBar value="" onChange={() => {}} />`}
  >
    <SearchBar value="" onChange={() => {}} />
  </ShowcaseLayout>
);

export default SearchBarPage;
