import React from 'react';

export interface ColorPickerProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const ColorPicker: React.FC<ColorPickerProps> = props => (
  <input type="color" className="oclui-color-picker" {...props} />
);
