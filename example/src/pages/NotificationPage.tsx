import React from "react";
import { Notification } from "../components/Notification/Notification";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const NotificationPage: React.FC = () => (
  <ShowcaseLayout
    title="Notification Component"
    description="A notification banner for alerts and messages."
    code={`<Notification message="Hello!" type="info" />`}
  >
    <Notification message="Hello!" type="info" />
  </ShowcaseLayout>
);

export default NotificationPage;
