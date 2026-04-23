import * as React from "react"
import { cn } from "@/src/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link" | "primary"
  size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap text-[10px] font-black uppercase tracking-[0.3em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-500 disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-white text-black hover:bg-indigo-500 hover:text-white shadow-none": variant === "default" || variant === "primary",
            "bg-red-500/20 border border-red-500/50 text-red-500 hover:bg-red-500 hover:text-white shadow-none": variant === "destructive",
            "border border-white/10 bg-transparent text-white hover:bg-white/5 shadow-none": variant === "outline",
            "bg-white/5 text-white hover:bg-white/10": variant === "secondary",
            "hover:bg-white/5 text-white hover:text-indigo-400": variant === "ghost",
            "text-indigo-400 underline-offset-4 hover:underline": variant === "link",
            "h-10 px-6": size === "default",
            "h-8 px-4 text-[9px]": size === "sm",
            "h-14 px-8 text-[11px]": size === "lg",
            "h-10 w-10": size === "icon",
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
