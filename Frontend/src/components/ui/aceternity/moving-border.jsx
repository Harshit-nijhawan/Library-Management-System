"use client"
import { cn } from "../../../utils/cn"

export const MovingBorder = ({
  children,
  duration = 2000,
  className,
  containerClassName,
  borderRadius = "1.75rem",
  offset = 16,
  ...props
}) => {
  return (
    <div
      className={cn("relative overflow-hidden p-[1px] flex justify-center items-center", containerClassName)}
      style={{
        borderRadius: borderRadius,
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(
              var(--moving-border-angle, 0deg),
              rgba(255,255,255, 0.15),
              rgba(125, 125, 125, 0.1) 10%,
              rgba(125, 125, 125, 0.1) 40%,
              rgba(255,255,255, 0.25)
            )
          `,
          backgroundSize: "200% 200%",
          animation: `moving-border ${duration}ms linear infinite`,
          translate: `${offset}px ${offset}px`,
          borderRadius: borderRadius,
        }}
      />
      <div
        className={cn("relative flex justify-center items-center bg-transparent z-10", className)}
        style={{
          borderRadius: `calc(${borderRadius} - 1px)`,
        }}
        {...props}
      >
        {children}
      </div>

      <style jsx>{`
        @keyframes moving-border {
          0% {
            --moving-border-angle: 0deg;
          }
          100% {
            --moving-border-angle: 360deg;
          }
        }
      `}</style>
    </div>
  )
}
