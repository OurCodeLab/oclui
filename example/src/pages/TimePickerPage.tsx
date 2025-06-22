import React from "react";
import { TimePicker } from "../components/TimePicker/TimePicker";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const TimePickerPage: React.FC = () => (
  <ShowcaseLayout
    title="TimePicker Component"
    description="A time picker input."
    code={`<TimePicker value="12:00" onChange={() => {}} />`}
  >
    <TimePicker value="12:00" onChange={() => {}} />
  </ShowcaseLayout>
);

export default TimePickerPage;
