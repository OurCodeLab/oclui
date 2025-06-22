import React from "react";
import { Carousel } from "../components/Carousel/Carousel";
import "../components/Carousel/Carousel.css";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const images = [
  { src: "https://placehold.co/240x160/7fdbff/232946?text=1", alt: "Image 1" },
  { src: "https://placehold.co/240x160/ffb86c/232946?text=2", alt: "Image 2" },
  { src: "https://placehold.co/240x160/ff7675/232946?text=3", alt: "Image 3" }
];

const CarouselPage: React.FC = () => (
  <ShowcaseLayout
    title="Carousel Component"
    description="A carousel for cycling through images."
    code={`<Carousel images={images} />`}
  >
    <Carousel images={images} />
  </ShowcaseLayout>
);

export default CarouselPage;
