import React from "react";
import { Breadcrumb } from "../components/Breadcrumb/Breadcrumb";
import "../components/Breadcrumb/Breadcrumb.css";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const items = [
  { label: "Home", href: "/" },
  { label: "Library", href: "/library" },
  { label: "Data", href: "/library/data" }
];

const BreadcrumbPage: React.FC = () => (
  <ShowcaseLayout
    title="Breadcrumb Component"
    description="A navigation aid for showing the user's location in the app."
    code={`<Breadcrumb items={items} />`}
  >
    <Breadcrumb items={items} />
  </ShowcaseLayout>
);

export default BreadcrumbPage;
