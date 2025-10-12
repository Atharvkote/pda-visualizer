"use client"

import type React from "react"
import { motion } from "framer-motion"
import { forwardRef } from "react"

interface AnimatedButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  variant?: "default" | "outline"
  size?: "default" | "sm" | "icon"
}

export const AnimatedButton = forwardRef<HTMLButtonElement, AnimatedButtonProps>(
  ({ children, className = "", variant = "default", size = "default", ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center rounded-md font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"

    const variantStyles = {
      default: "bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white hover:shadow-lg hover:shadow-[#3b82f6]/50",
      outline: "border-2 border-[#3b82f6]/30 text-[#3b82f6] hover:bg-[#3b82f6]/10 hover:border-[#3b82f6]",
    }

    const sizeStyles = {
      default: "px-4 py-2 text-md",
      sm: "px-3 py-1.5 text-xs",
      icon: "p-2",
    }

    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        <button
          ref={ref}
          className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
          {...props}
        >
          {children}
        </button>
      </motion.div>
    )
  },
)

AnimatedButton.displayName = "AnimatedButton"
