import React from 'react';

export interface QRCodeProps {
  value: string;
  size?: number;
}

// Placeholder: In a real library, use a QR code generator library
export const QRCode: React.FC<QRCodeProps> = ({ value, size = 128 }) => (
  <div className="oclui-qrcode" style={{ width: size, height: size, background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    QR: {value}
  </div>
);
