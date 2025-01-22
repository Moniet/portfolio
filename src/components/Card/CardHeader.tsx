import { WithChildren } from "@/types/helpers/WithChildren"
import React from "react"

const CardHeader = ({
  children,
  className,
}: WithChildren<{ className?: string }>) => {
  return (
    <>
      <h2
        className={`font-bold  text-zinc-800 text-center capitalize tracking-wider text-xl font-medium" ${className} [text-shadow:0px_1px_0px_rgba(105,105,105,0.5)] `}
        style={{ fontKerning: "normal" }}
      >
        {children}
      </h2>
    </>
  )
}

export default CardHeader
