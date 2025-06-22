import React from 'react';

export interface CodeSnippetProps {
  code: string;
  language?: string;
}

export const CodeSnippet: React.FC<CodeSnippetProps> = ({ code, language = 'javascript' }) => (
  <pre className={`oclui-code-snippet oclui-lang-${language}`}>
    <code>{code}</code>
  </pre>
);
