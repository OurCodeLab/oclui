import React from 'react';

export interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export const MarkdownEditor: React.FC<MarkdownEditorProps> = ({ value, onChange }) => (
  <textarea
    className="oclui-markdown-editor"
    value={value}
    onChange={e => onChange(e.target.value)}
  />
);
