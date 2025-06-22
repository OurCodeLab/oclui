import React from 'react';

export interface TimePickerProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const TimePicker: React.FC<TimePickerProps> = props => (
  <input type="time" className="oclui-time-picker" {...props} />
);
