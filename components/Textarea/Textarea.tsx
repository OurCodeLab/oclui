import React from 'react';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export const Textarea: React.FC<TextareaProps> = ({ label, ...props }) => (
  <label className="oclui-textarea">
    {label && <span>{label}</span>}
    <textarea {...props} />
  </label>
);
