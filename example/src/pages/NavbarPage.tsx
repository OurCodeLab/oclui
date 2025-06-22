import React from "react";
import { Navbar } from "../components/Navbar/Navbar";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const NavbarPage: React.FC = () => (
  <ShowcaseLayout
    title="Navbar Component"
    description="A navigation bar for your application."
    code={`<Navbar />`}
  >
    <Navbar links={[{ label: "Home", href: "/" }, { label: "Docs", href: "/docs" }]} />
  </ShowcaseLayout>
);

export default NavbarPage;
