"use client"
import { useEffect, useRef, useState } from "react"
import { cn } from "../../../utils/cn"

export const TextReveal = ({ text, className, revealText = true, children, ...props }) => {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting)
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [])

  return (
    <div ref={ref} className={cn("relative", className)} {...props}>
      <div
        className={cn(
          "absolute inset-0 z-10 bg-gradient-to-r from-gray-900 via-gray-900 to-gray-900",
          isIntersecting && revealText && "animate-reveal",
        )}
      />
      {text ? <span>{text}</span> : children}
    </div>
  )
}
