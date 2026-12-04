import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
}

const variants: Record<ButtonVariant, string> = {
  primary: "bg-[#6965FF] text-white hover:bg-[#5752F5]",
  secondary: "bg-[#3987FF] text-white hover:bg-[#2877EA]",
  outline:
    "border border-[#293142] text-[#A5ADBA] hover:border-[#6965FF]/60 hover:text-[#F4F6FA]",
  ghost: "text-[#A5ADBA] hover:bg-[#161C28] hover:text-[#F4F6FA]",
};

export function Button({
  children,
  className = "",
  type = "button",
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6965FF] disabled:pointer-events-none disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
