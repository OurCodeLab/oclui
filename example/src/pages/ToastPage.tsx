import React from "react";
import { Toast } from "../components/Toast/Toast";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const ToastPage: React.FC = () => (
  <ShowcaseLayout
    title="Toast Component"
    description="A toast notification for brief messages."
    code={`<Toast message="Hello!" type="success" />`}
  >
    <Toast message="Hello!" type="success" />
  </ShowcaseLayout>
);

export default ToastPage;
