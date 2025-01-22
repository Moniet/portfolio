import React, { useEffect, useRef, useState } from "react"

const HomePageSkeleton = () => {
  const [isMounted, setIsMounted] = useState(false)
  const [remove, setRemove] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    let anim = ref.current?.animate(
      [
        {
          opacity: 1,
        },
        {
          opacity: 0,
        },
      ],
      {
        duration: 250,
      },
    )

    if (anim) {
      anim.onfinish = () => {
        setRemove(true)
      }
    }
  }, [isMounted])

  if (remove) return null

  return (
    <div
      className="flex flex-row w-full min-h-screen h-full relative z-1 flex-wrap p-4 pt-0"
      ref={ref}
    >
      <div className="border border-slate-500 inset-0 bg-slate-200 flex-auto animate-pulse min-h-[500px] min-w-[300px] sm:min-w-[50%]" />
      <div className="border border-slate-500 inset-0 bg-slate-200 flex-auto animate-pulse min-h-[500px] min-w-[300px] sm:w-[50%] " />
      <div className="border border-slate-500 inset-0 bg-slate-200 flex-auto animate-pulse min-h-[500px] min-w-[300px] sm:w-[100%]" />
      <div className="border border-slate-500 inset-0 bg-slate-200 flex-auto animate-pulse min-h-[500px] min-w-[300px] sm:w-[100%]" />
    </div>
  )
}

export default HomePageSkeleton
