import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const classes =
    variant === "primary"
      ? "btn btn-primary"
      : "btn btn-secondary";

  return (
    <button
      className={`${classes} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}