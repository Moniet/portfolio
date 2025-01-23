"use client"

import React, { ReactNode, useEffect } from "react"
import { FaCodepen, FaGithub, FaInbox, FaLinkedinIn } from "react-icons/fa"

const Tooltip = ({
  children,
  content,
}: {
  children: ReactNode
  content: string
}) => {
  const [show, setShow] = React.useState(false)

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      {children}

      <div
        role="tooltip"
        className="absolute z-[100] duration-300 inline-block px-3 py-2 text-xs text-white bg-gray-900 rounded-lg shadow-sm whitespace-no-wrap transition-all"
        style={{
          top: "-100%",
          left: "50%",
          opacity: show ? 1 : 0,
          transform: "translateX(-50%) translateY(100%)",
        }} // Adjust positioning as needed
      >
        {content}
      </div>
    </div>
  )
}

const Link = ({ href, children }: { href: string; children: ReactNode }) => {
  return (
    <a
      href={href}
      className="flex text-zinc-600 hover:text-zinc-800 border-zinc-600 tracking-widest text-sm sm:text-md px-4 border-dashed"
    >
      {children}
    </a>
  )
}

const Nav = () => {
  return (
    <div
      className="w-full sticky top-0 left-0 max-w-[900px] block mx-auto -z-1"
      style={{ zIndex: 0 }}
    >
      <nav className="h-full flex flex-col sm:flex-row gap-4 items-center w-full rounded-lg  py-8 px-4 text-slate-900 justify-between">
        <div className="text-2xl font-bold">
          <h1 className="tracking-wider text-zinc-900">Moniet Sawhney</h1>
        </div>
        <div className="flex divide-x items-center text-slate-900">
          <Link href="https://github.com/moniet">
            <Tooltip content="Github">
              <FaGithub className="size-4 pointer-events-none" />
            </Tooltip>
          </Link>
          <Link href="https://linkedin.com/in/moniet">
            <Tooltip content="LinkedIn">
              <FaLinkedinIn className="size-4 pointer-events-none" />
            </Tooltip>
          </Link>
          <Link href="https://codepen.io/moniet">
            <Tooltip content="Codepen">
              <FaCodepen className="size-4 pointer-events-none" />
            </Tooltip>
          </Link>
          <Link href="mailto:info@moniet.dev">
            <Tooltip content="Email">
              <FaInbox className="pointer-events-none" size={15} />
            </Tooltip>
          </Link>
        </div>
      </nav>
    </div>
  )
}

export default Nav
