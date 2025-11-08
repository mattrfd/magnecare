import styles from "./index.module.css";
import { forwardRef } from "react";

const Input = forwardRef(function Input({ 
  type = "text",
  value,
  onChange,
  placeholder,
  disabled = false,
  required = false,
  id,
  name,
  ariaLabel,
  ariaDescribedBy,
  ariaInvalid,
  autoComplete,
  maxLength,
  minLength,
  pattern,
  className,
  error,
  ...props 
}, ref) {
  const inputId = id || `input-${name || 'field'}`;
  
  return (
    <div className={styles.inputWrapper}>
      <input 
        ref={ref}
        id={inputId}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        aria-invalid={ariaInvalid || (error ? "true" : "false")}
        autoComplete={autoComplete}
        maxLength={maxLength}
        minLength={minLength}
        pattern={pattern}
        className={`${styles.input} ${error ? styles.inputError : ''} ${className || ''}`}
        {...props}
      />
    </div>
  );
});

export default Input;