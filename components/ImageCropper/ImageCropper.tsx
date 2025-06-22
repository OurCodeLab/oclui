import React from 'react';

export interface ImageCropperProps {
  src: string;
  onCrop: (croppedDataUrl: string) => void;
}

// Placeholder: In a real library, use a cropper library
export const ImageCropper: React.FC<ImageCropperProps> = ({ src }) => (
  <div className="oclui-image-cropper">
    <img src={src} alt="crop" />
    {/* Cropping UI would go here */}
  </div>
);
