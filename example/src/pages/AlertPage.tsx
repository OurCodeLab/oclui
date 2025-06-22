import React from "react";
import { Alert } from "../components/Alert/Alert";
import "../components/Alert/Alert.css";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const AlertPage: React.FC = () => (
  <ShowcaseLayout
    title="Alert Component"
    description="A dismissible alert for important messages."
    code={`<Alert type=\"success\">Success message!</Alert>`}
  >
    <Alert type="success">Success message!</Alert>
    <Alert type="info">Info message!</Alert>
    <Alert type="warning">Warning message!</Alert>
    <Alert type="error">Error message!</Alert>
  </ShowcaseLayout>
);

export default AlertPage;
