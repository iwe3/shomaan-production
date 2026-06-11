import { cn } from "@/src/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "dark";
  size?: "sm" | "md" | "lg";
  rounded?: "full" | "xl";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", rounded = "full", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-bold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none ring-offset-background",
          {
            "bg-blue-500 text-white hover:bg-blue-600 shadow-xl shadow-blue-500/20": variant === "primary",
            "bg-emerald-500 text-white hover:bg-emerald-600 shadow-xl shadow-emerald-500/20": variant === "secondary",
            "bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/20": variant === "dark",
            "border-2 border-slate-200 bg-white hover:bg-slate-50 text-slate-900": variant === "outline",
            "bg-transparent hover:bg-slate-100 text-slate-700": variant === "ghost",
            "h-9 px-4 text-sm": size === "sm",
            "h-12 px-6 text-base": size === "md",
            "h-14 px-8 text-lg": size === "lg",
            "rounded-full": rounded === "full",
            "rounded-xl": rounded === "xl",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
