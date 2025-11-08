import styles from "./index.module.css";

export function PrimaryButton({ 
  children, 
  onClick, 
  type = "button",
  disabled = false,
  ariaLabel,
  ariaDescribedBy,
  ...props 
}) {
  return (
    <button 
      className={`${styles.button} ${styles.primaryButton}`} 
      onClick={onClick}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
      {...props}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ 
  children, 
  onClick, 
  type = "button",
  disabled = false,
  ariaLabel,
  ariaDescribedBy,
  ...props 
}) {
  return (
    <button 
      className={`${styles.button} ${styles.secondaryButton}`} 
      onClick={onClick}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
      {...props}
    >
      {children}
    </button>
  );
}
