import React from "react";
import { Form } from "../components/Form/Form";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const FormPage: React.FC = () => (
  <ShowcaseLayout
    title="Form Component"
    description="A simple form wrapper component."
    code={`<Form onSubmit={e => e.preventDefault()}>...</Form>`}
  >
    <Form onSubmit={e => e.preventDefault()}>
      <input placeholder="Name" />
      <button type="submit">Submit</button>
    </Form>
  </ShowcaseLayout>
);

export default FormPage;
