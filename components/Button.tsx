import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "outline" | "danger";

type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variants: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-primary-dark",
  secondary: "bg-secondary text-dark hover:bg-amber-400",
  outline:
    "border border-primary text-primary hover:bg-primary hover:text-white",
  danger: "bg-red-500 text-white hover:bg-red-600",
};

const sizes: Record<Size, string> = {
  sm: "px-3 py-2 text-sm",
  md: "px-5 py-3 text-sm",
  lg: "px-7 py-4 text-base",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`
            inline-flex items-center justify-center
            rounded-lg font-semibold transition
            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-primary
            disabled:opacity-50
            ${variants[variant]}
            ${sizes[size]}
            ${className}
            `}
    >
      {children}
    </button>
  );
}
