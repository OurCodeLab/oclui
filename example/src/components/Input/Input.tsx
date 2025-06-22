import React, { useRef } from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: React.ReactNode;
  error?: string;
  success?: string;
  animated?: boolean;
}

export const Input: React.FC<InputProps> = ({ label, icon, error, success, animated = true, ...props }) => {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <label className={`oclui-input${animated ? ' oclui-input-animated' : ''}${error ? ' oclui-input-error' : ''}${success ? ' oclui-input-success' : ''}`}
      style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '0.25em' }}>
      {label && <span className="oclui-input-label">{label}</span>}
      <div className="oclui-input-wrapper" style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
        {icon && <span className="oclui-input-icon">{icon}</span>}
        <input
          ref={ref}
          {...props}
          className="oclui-input-field"
          style={{
            paddingLeft: icon ? 36 : undefined,
            animation: animated ? 'oclui-input-fade-in 0.5s' : undefined
          }}
        />
      </div>
      {error && <span className="oclui-input-error-msg">{error}</span>}
      {success && <span className="oclui-input-success-msg">{success}</span>}
    </label>
  );
};
