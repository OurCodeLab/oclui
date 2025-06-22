import React from 'react';

export interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({ value, onChange }) => (
  <div className="oclui-rich-text-editor" contentEditable suppressContentEditableWarning onInput={e => onChange((e.target as HTMLElement).innerHTML)} dangerouslySetInnerHTML={{ __html: value }} />
);
