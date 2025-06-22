import React from "react";
import { ListGroup } from "../components/ListGroup/ListGroup";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const items = ["Item 1", "Item 2", "Item 3"];

const ListGroupPage: React.FC = () => (
  <ShowcaseLayout
    title="ListGroup Component"
    description="A simple list group for displaying items."
    code={`<ListGroup items={items} />`}
  >
    <ListGroup items={items} />
  </ShowcaseLayout>
);

export default ListGroupPage;
