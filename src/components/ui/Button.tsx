import * as React from "react"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-sm font-heading text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
          {
            "bg-white text-black hover:bg-neutral-200": variant === "primary",
            "bg-neutral-900 text-white hover:bg-neutral-800": variant === "secondary",
            "border border-neutral-800 bg-transparent hover:border-neutral-700 hover:bg-neutral-900": variant === "outline",
            "hover:bg-neutral-900 hover:text-white text-neutral-400": variant === "ghost",
            "h-8 px-3 text-xs": size === "sm",
            "h-10 px-5": size === "md",
            "h-12 px-8 text-base": size === "lg",
          },
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
