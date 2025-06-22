import React from 'react';

export interface PasswordStrengthMeterProps {
  value: string;
}

export const PasswordStrengthMeter: React.FC<PasswordStrengthMeterProps> = ({ value }) => {
  const getStrength = (val: string) => {
    if (val.length > 10) return 'strong';
    if (val.length > 5) return 'medium';
    if (val.length > 0) return 'weak';
    return '';
  };
  const strength = getStrength(value);
  return (
    <div className={`oclui-password-strength oclui-password-strength-${strength}`}>
      {strength && <span>{strength}</span>}
    </div>
  );
};
