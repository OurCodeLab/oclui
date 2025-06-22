import React from "react";
import { PasswordStrengthMeter } from "../components/PasswordStrengthMeter/PasswordStrengthMeter";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const PasswordStrengthMeterPage: React.FC = () => (
  <ShowcaseLayout
    title="PasswordStrengthMeter Component"
    description="A meter to show password strength."
    code={`<PasswordStrengthMeter password="password123" />`}
  >
    <PasswordStrengthMeter value="password123" />
  </ShowcaseLayout>
);

export default PasswordStrengthMeterPage;
