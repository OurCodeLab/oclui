import React from 'react';

export interface RatingProps {
  value: number;
  max?: number;
  onChange?: (value: number) => void;
}

export const Rating: React.FC<RatingProps> = ({ value, max = 5, onChange }) => (
  <div className="oclui-rating">
    {Array.from({ length: max }).map((_, i) => (
      <span
        key={i}
        className={`oclui-rating-star${i < value ? ' filled' : ''}`}
        onClick={() => onChange && onChange(i + 1)}
        style={{ cursor: onChange ? 'pointer' : 'default' }}
      >
        ★
      </span>
    ))}
  </div>
);
