import React from "react";
import { ImageGallery } from "../components/ImageGallery/ImageGallery";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const images = [
  "/images/sample1.jpg",
  "/images/sample2.jpg"
];

const ImageGalleryPage: React.FC = () => (
  <ShowcaseLayout
    title="ImageGallery Component"
    description="A simple image gallery."
    code={`<ImageGallery images={images} />`}
  >
    <ImageGallery images={images} />
  </ShowcaseLayout>
);

export default ImageGalleryPage;
