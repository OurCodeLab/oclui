import React from 'react';

export interface FileExplorerItem {
  name: string;
  type: 'file' | 'folder';
  children?: FileExplorerItem[];
}

export interface FileExplorerProps {
  items: FileExplorerItem[];
}

const renderItems = (items: FileExplorerItem[]) => (
  <ul className="oclui-file-explorer">
    {items.map((item, i) => (
      <li key={i} className={`oclui-file-explorer-item oclui-file-explorer-${item.type}`}>
        {item.name}
        {item.type === 'folder' && item.children && renderItems(item.children)}
      </li>
    ))}
  </ul>
);

export const FileExplorer: React.FC<FileExplorerProps> = ({ items }) => renderItems(items);
