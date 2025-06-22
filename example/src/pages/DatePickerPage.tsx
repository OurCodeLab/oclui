import React from "react";
import { DatePicker } from "../components/DatePicker/DatePicker";
import "../components/DatePicker/DatePicker.css";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const DatePickerPage: React.FC = () => (
  <ShowcaseLayout
    title="DatePicker Component"
    description="A simple date picker input."
    code={`<DatePicker />`}
  >
    <DatePicker />
  </ShowcaseLayout>
);

export default DatePickerPage;
