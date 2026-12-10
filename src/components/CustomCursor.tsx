import * as React from "react"
import { createPortal } from "react-dom"
import { motion, useMotionValue, useSpring } from "motion/react"

const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], input, textarea, select, .work-experience-item"

const useCursorState = () => {
  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)
  const [isVisible, setIsVisible] = React.useState(false)
  const [isHovering, setIsHovering] = React.useState(false)
  const [isPressed, setIsPressed] = React.useState(false)

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      setIsVisible(true)

      const target = e.target as Element | null
      const interactive = Boolean(target?.closest(INTERACTIVE_SELECTOR))
      setIsHovering((prev) => (prev === interactive ? prev : interactive))
    }

    const handleMouseDown = () => setIsPressed(true)
    const handleMouseUp = () => setIsPressed(false)
    const handleMouseLeave = () => {
      setIsVisible(false)
      setIsHovering(false)
      setIsPressed(false)
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    window.addEventListener("mousedown", handleMouseDown)
    window.addEventListener("mouseup", handleMouseUp)
    document.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mousedown", handleMouseDown)
      window.removeEventListener("mouseup", handleMouseUp)
      document.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [mouseX, mouseY])

  return { mouseX, mouseY, isVisible, isHovering, isPressed }
}

type Props = {
  hideDefaultCursor: boolean
  size: number
  hoverScale: number
  bgColor: string
  borderColor: string
  opacity: number
  opacityOnHover: number
  borderWidth: number
}

const emptySubscribe = () => () => {}

const positionSpring = {
  stiffness: 420,
  damping: 32,
  mass: 0.45,
}

const scaleSpring = {
  type: "spring" as const,
  stiffness: 340,
  damping: 26,
  mass: 0.6,
}

const CircleCursor = ({
  size = 22,
  opacity = 1,
  opacityOnHover = 0.65,
  borderColor = "transparent",
  borderWidth = 0,
  hoverScale = 2.4,
  bgColor = "rgba(99, 102, 241, 1)",
  hideDefaultCursor = false,
}: Partial<Props>) => {
  const { mouseX, mouseY, isVisible, isHovering, isPressed } = useCursorState()
  const smoothX = useSpring(mouseX, positionSpring)
  const smoothY = useSpring(mouseY, positionSpring)
  const isClient = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  )

  React.useEffect(() => {
    if (!hideDefaultCursor) return

    document.body.style.cursor = "none"
    return () => {
      document.body.style.cursor = ""
    }
  }, [hideDefaultCursor])

  if (!isClient) return null

  const targetScale = isPressed
    ? isHovering
      ? hoverScale * 0.85
      : 0.82
    : isHovering
      ? hoverScale
      : 1

  return createPortal(
    <div data-type="fc-cursor" className="max-lg:hidden">
      <motion.div
        className="fixed top-0 left-0  z-cursor pointer-events-none will-change-transform"
        style={{
          x: smoothX,
          y: smoothY,
        }}
      >
        <motion.div
          className="pointer-events-none rounded-full will-change-transform backdrop-invert"
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: isVisible ? targetScale : 0,
            opacity: !isVisible ? 0 : isHovering ? opacityOnHover : opacity,
          }}
          transition={scaleSpring}
          style={{
            width: size,
            height: size,
            marginLeft: -size / 2,
            marginTop: -size / 2,
            backgroundColor: bgColor,
            borderStyle: borderWidth > 0 ? "solid" : "none",
            borderColor,
            borderWidth,
          }}
        />
      </motion.div>
    </div>,
    document.body,
  )
}

export default CircleCursor
