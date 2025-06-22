import React from "react";
import { Table } from "../components/Table/Table";
import "../components/Table/Table.css";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const columns = [
  { key: "name", label: "Name", sortable: true, filterable: true },
  { key: "age", label: "Age", sortable: true },
  { key: "role", label: "Role", filterable: true }
];
const data = [
  { name: "Alice", age: 28, role: "Developer" },
  { name: "Bob", age: 34, role: "Designer" },
  { name: "Charlie", age: 25, role: "Manager" }
];

const TablePage: React.FC = () => (
  <ShowcaseLayout
    title="Table Component"
    description="A feature-rich table with sorting, filtering, resizable columns, and pagination."
    code={`<Table columns={columns} data={data} />`}
  >
    <Table columns={columns} data={data} />
  </ShowcaseLayout>
);

export default TablePage;
