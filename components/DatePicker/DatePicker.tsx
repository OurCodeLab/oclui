import React from 'react';

export interface DatePickerProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const DatePicker: React.FC<DatePickerProps> = props => (
  <input type="date" className="oclui-date-picker" {...props} />
);
