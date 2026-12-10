import { WithChildren } from "@/types/helpers/WithChildren"
import classnames from "classnames"
import React from "react"

const CardHeader = ({
  children,
  className,
}: WithChildren<{ className?: string }>) => {
  return (
    <h2
      className={classnames(
        "font-display font-extrabold text-zinc-900 tracking-tight text-xl sm:text-2xl",
        className,
      )}
    >
      {children}
    </h2>
  )
}

export default CardHeader
