"use client"
import { useState, useRef } from "react"
import { cn } from "../../../utils/cn"

export const Card3D = ({ children, className, containerClassName, cardClassName, ...props }) => {
  const [rotateX, setRotateX] = useState(0)
  const [rotateY, setRotateY] = useState(0)
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const card = cardRef.current
    const rect = card.getBoundingClientRect()
    const cardCenterX = rect.left + rect.width / 2
    const cardCenterY = rect.top + rect.height / 2
    const mouseX = e.clientX - cardCenterX
    const mouseY = e.clientY - cardCenterY

    // Calculate rotation values based on mouse position
    // Adjust divisor to control sensitivity
    const rotateY = mouseX / (rect.width / 15)
    const rotateX = -mouseY / (rect.height / 15)

    setRotateX(rotateX)
    setRotateY(rotateY)
  }

  const handleMouseLeave = () => {
    // Reset rotation when mouse leaves
    setRotateX(0)
    setRotateY(0)
  }

  return (
    <div
      className={cn("py-20 flex items-center justify-center", containerClassName)}
      style={{
        perspective: "1000px",
      }}
      {...props}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={cn("relative transition-all duration-200 ease-linear", className)}
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        <div className={cn("h-full w-full rounded-xl bg-black p-6", cardClassName)}>{children}</div>
      </div>
    </div>
  )
}
