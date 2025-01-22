import React, { PropsWithChildren, useRef } from "react"
import classNames from "classnames"
import { useScroll, motion, useTransform, useSpring } from "motion/react"
import type { UseScrollOptions } from "motion/react"
import classnames from "classnames"

const ParallaxItem = ({
  children,
  className,
  from = 0,
  style = {} as any,
  to = -200,
  offset = ["start end", "end start"],
  tagName = "div",
  withRotation,
}: PropsWithChildren<{
  className?: string
  offset?: UseScrollOptions["offset"]
  from?: number
  style?: Partial<CSSStyleDeclaration>
  to?: number
  tagName?: any
  withRotation?: boolean
}>) => {
  const ref = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset,
  })
  const posY = useTransform(scrollYProgress, [0, 1], [from, to])
  const rotate = useTransform(
    scrollYProgress,
    [0, 1],
    ["0deg", withRotation ? "360deg" : "0deg"]
  )

  //@ts-ignore
  const Component = motion[tagName]

  return (
    <Component
      style={{ ...style, y: posY, rotate }}
      ref={ref}
      className={classnames("absolute", className)}
    >
      {children}
    </Component>
  )
}

export default ParallaxItem
