"use client"

import React, { ReactNode } from "react"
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
      className="relative inline-flex"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
    >
      {children}

      <div
        role="tooltip"
        className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-2.5 z-nav px-2.5 py-1 font-mono text-[11px] font-semibold text-zinc-900 bg-yellow-300 border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] whitespace-nowrap transition-all duration-150"
        style={{
          opacity: show ? 1 : 0,
          transform: show ? "translateY(0px)" : "translateY(-4px)",
        }}
      >
        {content}
      </div>
    </div>
  )
}

const NavIconLink = ({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: ReactNode
}) => {
  const isExternal = href.startsWith("http")
  return (
    <Tooltip content={label}>
      <a
        href={href}
        aria-label={label}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="size-9 flex items-center justify-center bg-[#FAF9F5] hover:bg-yellow-300 text-zinc-900 border-2 border-zinc-900 neo-brutal-sm"
      >
        {children}
      </a>
    </Tooltip>
  )
}

const Nav = () => {
  return (
    <header className="sticky top-0 sm:top-3 z-nav px-4 pt-4">
      <nav className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-white border-2 border-zinc-900 shadow-[4px_4px_0px_#18181b] px-4 sm:px-5 py-3">
        <div className="flex items-center gap-3">
          <h1 className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-zinc-900">
            Moniet Sawhney
          </h1>
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 bg-emerald-300 border-2 border-zinc-900 font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-900">
            <span className="size-1.5 rounded-full bg-zinc-900" />
            Available
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <NavIconLink href="https://github.com/moniet" label="GitHub">
            <FaGithub className="size-4 pointer-events-none" />
          </NavIconLink>
          <NavIconLink href="https://linkedin.com/in/moniet" label="LinkedIn">
            <FaLinkedinIn className="size-4 pointer-events-none" />
          </NavIconLink>
          <NavIconLink href="https://codepen.io/moniet" label="CodePen">
            <FaCodepen className="size-4 pointer-events-none" />
          </NavIconLink>
          <NavIconLink href="mailto:info@moniet.dev" label="Email">
            <FaInbox className="size-4 pointer-events-none" />
          </NavIconLink>
        </div>
      </nav>
    </header>
  )
}

export default Nav
