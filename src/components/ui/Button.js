import React from 'react';
import { useI18n } from '../../hooks';

const Button = ({ 
  children, 
  onClick, 
  disabled = false, 
  type = 'button',
  variant = 'primary',
  ...props 
}) => {
  const { getTextAlign } = useI18n();

  const baseStyle = {
    padding: '12px 24px',
    border: 'none',
    borderRadius: '4px',
    fontSize: '14px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    textAlign: getTextAlign(),
    transition: 'background-color 0.2s',
    ...props.style
  };

  const variants = {
    primary: {
      backgroundColor: disabled ? '#dadce0' : '#1a73e8',
      color: 'white',
      ':hover': {
        backgroundColor: disabled ? '#dadce0' : '#1669d6'
      }
    },
    danger: {
      backgroundColor: disabled ? '#dadce0' : '#dc3545',
      color: 'white',
      ':hover': {
        backgroundColor: disabled ? '#dadce0' : '#c82333'
      }
    }
  };

  const buttonStyle = {
    ...baseStyle,
    ...variants[variant],
    ...(disabled && variants[variant].disabled)
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={buttonStyle}
      onMouseOver={(e) => {
        if (!disabled && variants[variant][':hover']) {
          e.target.style.backgroundColor = variants[variant][':hover'].backgroundColor;
        }
      }}
      onMouseOut={(e) => {
        if (!disabled) {
          e.target.style.backgroundColor = variants[variant].backgroundColor;
        }
      }}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;