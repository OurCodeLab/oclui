import React from "react";
import { ImageCropper } from "../components/ImageCropper/ImageCropper";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const ImageCropperPage: React.FC = () => (
  <ShowcaseLayout
    title="ImageCropper Component"
    description="A component for cropping images."
    code={`<ImageCropper />`}
  >
    <ImageCropper src="/images/sample.jpg" onCrop={() => {}} />
  </ShowcaseLayout>
);

export default ImageCropperPage;
