import * as React from "react"
import { cn } from "@/src/lib/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-none border border-white/10 bg-[#050505] px-4 py-2 text-sm font-mono text-[#F5F5F5] transition-colors file:border-0 file:bg-transparent file:text-[10px] file:uppercase file:tracking-widest file:font-medium placeholder:text-white/30 focus-visible:outline-none focus-visible:border-indigo-500 focus-visible:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
