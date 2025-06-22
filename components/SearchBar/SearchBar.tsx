import React from 'react';

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({ value, onChange, placeholder }) => (
  <input
    className="oclui-search-bar"
    type="search"
    value={value}
    onChange={e => onChange(e.target.value)}
    placeholder={placeholder}
  />
);
