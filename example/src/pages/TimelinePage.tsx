import React from "react";
import { Timeline } from "../components/Timeline/Timeline";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const events = [
  { label: "Event 1", date: "2024-01-01" },
  { label: "Event 2", date: "2024-02-01" },
];

const TimelinePage: React.FC = () => (
  <ShowcaseLayout
    title="Timeline Component"
    description="A timeline for displaying events."
    code={`<Timeline events={events} />`}
  >
    <Timeline events={events} />
  </ShowcaseLayout>
);

export default TimelinePage;
