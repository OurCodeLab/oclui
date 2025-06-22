import React from "react";
import { DataTable } from "../components/DataTable/DataTable";
import "../components/DataTable/DataTable.css";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const columns = [
  { header: "Name", accessor: "name" },
  { header: "Age", accessor: "age" },
];
const data = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
];

const DataTablePage: React.FC = () => (
  <ShowcaseLayout
    title="DataTable Component"
    description="A simple data table for displaying tabular data."
    code={`<DataTable columns={columns} data={data} />`}
  >
    <DataTable columns={columns} data={data} />
  </ShowcaseLayout>
);

export default DataTablePage;
