import React, { useState } from "react";
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";
import styles from "./index.module.scss";

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  startIcon?: React.ReactNode;
}

export default function TextInput({
  label,
  error,
  type = "text",
  startIcon,
  className,
  ...props
}: TextInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;

  const handleTogglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className={styles.wrapper}>
      {label && (
        <label style={{ marginBottom: "4px", fontSize: "0.875rem" }}>
          {label}
        </label>
      )}

      <div
        className={`${styles.inputContainer} ${error ? styles.error : ""} ${className || ""}`}
      >
        {startIcon && <div className={styles.adornment}>{startIcon}</div>}

        <input type={inputType} {...props} />

        {isPassword && (
          <div
            className={styles.adornment}
            onClick={handleTogglePassword}
            role="button"
            aria-label="Toggle password visibility"
          >
            {showPassword ? (
              <IoEyeOffOutline size={20} />
            ) : (
              <IoEyeOutline size={20} />
            )}
          </div>
        )}
      </div>

      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
}
