import React from "react";
import { QRCode } from "../components/QRCode/QRCode";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const QRCodePage: React.FC = () => (
  <ShowcaseLayout
    title="QRCode Component"
    description="A QR code generator."
    code={`<QRCode value="https://example.com" />`}
  >
    <QRCode value="https://example.com" />
  </ShowcaseLayout>
);

export default QRCodePage;
