import React from 'react';

export interface ImageGalleryProps {
  images: string[];
}

export const ImageGallery: React.FC<ImageGalleryProps> = ({ images }) => (
  <div className="oclui-image-gallery">
    {images.map((src, i) => (
      <img key={i} src={src} alt="gallery" className="oclui-image-gallery-img" />
    ))}
  </div>
);
