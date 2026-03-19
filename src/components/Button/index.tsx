import React from "react";
import styles from "./index.module.scss";

const cn = (...classes: string[]) => classes.filter(Boolean).join(" ");

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "contained" | "outlined" | "text";
  size?: "small" | "medium" | "large";
  children: React.ReactNode;
}

export default function Button({
  variant = "contained",
  size = "medium",
  className,
  children,
  ...props
}: ButtonProps) {
  const buttonClasses = cn(
    styles.btn,
    styles[variant],
    styles[size],
    className || "",
  );

  return (
    <button className={buttonClasses} {...props}>
      {children}
    </button>
  );
}
