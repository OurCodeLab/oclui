import React from 'react';

export interface FileUploadProps {
  onChange: (files: FileList | null) => void;
  accept?: string;
  multiple?: boolean;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onChange, accept, multiple }) => (
  <input
    type="file"
    className="oclui-file-upload"
    accept={accept}
    multiple={multiple}
    onChange={e => onChange(e.target.files)}
  />
);
