"use client"

import { WithChildren } from "@/types/helpers/WithChildren"
import { MotionProps, motion } from "motion/react"
import classnames from "classnames"

type Props = WithChildren<
  {
    className?: string
    neoBrutalBorders?: boolean
  } & MotionProps
>

const CardContainer = ({
  children,
  className = "",
  neoBrutalBorders = true,
  ...rest
}: Props) => {
  return (
    <motion.div
      className={classnames(
        "bg-white flex",
        neoBrutalBorders && "border-2 border-zinc-900 neo-brutal-card",
        className,
      )}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

export default CardContainer
