import React, { useState } from 'react';

export interface CarouselProps {
  images: string[];
}

export const Carousel: React.FC<CarouselProps> = ({ images }) => {
  const [index, setIndex] = useState(0);
  const prev = () => setIndex(i => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setIndex(i => (i === images.length - 1 ? 0 : i + 1));
  return (
    <div className="oclui-carousel">
      <button onClick={prev}>Prev</button>
      <img src={images[index]} alt="carousel" className="oclui-carousel-image" />
      <button onClick={next}>Next</button>
    </div>
  );
};
