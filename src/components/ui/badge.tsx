import * as React from "react"
import { cn } from "@/src/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "destructive" | "outline" | "success" | "warning"
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center border px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.2em] transition-colors focus:outline-none",
        {
          "border-transparent bg-indigo-500 text-white shadow-none": variant === "default",
          "border-white/10 bg-white/5 text-white": variant === "secondary",
          "border-red-500/20 bg-red-500/10 text-red-500": variant === "destructive",
          "border-green-500/20 bg-green-500/10 text-green-500": variant === "success",
          "border-amber-500/20 bg-amber-500/10 text-amber-500": variant === "warning",
          "border-white/20 text-white": variant === "outline"
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }
