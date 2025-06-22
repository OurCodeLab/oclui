import React from "react";
import { SignaturePad } from "../components/SignaturePad/SignaturePad";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const SignaturePadPage: React.FC = () => (
  <ShowcaseLayout
    title="SignaturePad Component"
    description="A signature pad for drawing signatures."
    code={`<SignaturePad />`}
  >
    <SignaturePad />
  </ShowcaseLayout>
);

export default SignaturePadPage;
