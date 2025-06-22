import React from 'react';

export interface SignaturePadProps {
  width?: number;
  height?: number;
  onEnd?: (dataUrl: string) => void;
}

// Placeholder: In a real library, use a signature pad library
export const SignaturePad: React.FC<SignaturePadProps> = ({ width = 300, height = 150 }) => (
  <canvas className="oclui-signature-pad" width={width} height={height} />
);
