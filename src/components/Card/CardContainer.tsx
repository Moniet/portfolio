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
        `bg-slate-50 backdrop-blur-sm outline 
         outline-zinc-800 p-6 flex transition-shadow duration-500`,
        neoBrutalBorders ? "" : "",
        className
      )}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

export default CardContainer
