import type { ComponentPropsWithoutRef } from "react";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: "primary" | "secondary";
  shadow?: "hard" | "hard-sm" | "none";
  icon?: string;
};

const shadowClasses = {
    hard: "shadow-hard",
    "hard-sm": "shadow-hard-sm",
    none: "shadow-none",
};

export default function Button({
  className = "",
  type = "button",
  variant="primary",
  shadow="none",
  icon,
  children,
  ...props
}: ButtonProps) {
    const colorClass =
        variant === "secondary" ? "bg-sunny text-ink" : "bg-cobalt text-white";
  return (
    <button
      type={type}
        className={`inline-flex flex-row flex-nowrap items-center justify-center gap-2 rounded-full border-2 border-ink px-4 py-3 font-bold ${shadowClasses[shadow]} ${colorClass} ${className}`}      {...props}
    >
        {icon && (<img src={icon} alt="" aria-hidden="true" className="h-5 w-5 shrink-0 object-contain"/>)}
        {children}
    </button>
  );
}