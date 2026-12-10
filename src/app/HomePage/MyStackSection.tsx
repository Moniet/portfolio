import { CardContainer, CardHeader } from "@/components/Card"
import React from "react"
import { motion } from "motion/react"
import { RiBearSmileLine } from "react-icons/ri"
import {
  BiCode,
  BiLogoFigma,
  BiLogoReact,
  BiLogoTailwindCss,
  BiLogoTypescript,
} from "react-icons/bi"
import {
  SiLangchain,
  SiPostgresql,
  SiTestinglibrary,
  SiVercel,
} from "react-icons/si"
import { FaFire } from "react-icons/fa"

const stackList = [
  {
    label: "TypeScript",
    color: "#2563eb",
    Icon: BiLogoTypescript,
  },
  {
    label: "React",
    color: "#0284c7",
    Icon: BiLogoReact,
  },
  {
    label: "Tailwind",
    color: "#0ea5e9",
    Icon: BiLogoTailwindCss,
  },
  {
    label: "Figma",
    color: "#7c3aed",
    Icon: BiLogoFigma,
  },
  {
    label: "React Native",
    color: "#0284c7",
    Icon: BiLogoReact,
  },
  {
    label: "Hono.js",
    color: "#ea580c",
    Icon: FaFire,
  },
  {
    label: "Postgres",
    color: "#336791",
    Icon: SiPostgresql,
  },
  {
    label: "LangChain",
    color: "#059669",
    Icon: SiLangchain,
  },
  {
    label: "AI SDK",
    color: "#18181b",
    Icon: SiVercel,
  },
  {
    label: "React Testing Library",
    color: "#dc2626",
    Icon: SiTestinglibrary,
  },
  {
    label: "Zustand",
    color: "#7c3aed",
    Icon: RiBearSmileLine,
  },
]

type StackProps = (typeof stackList)[0] & { delay: number }

const StackItem = ({ Icon, color, label, delay }: StackProps) => {
  return (
    <motion.li
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.25, ease: "easeOut" }}
      className="px-3 py-2 bg-[#FAF9F5] hover:bg-yellow-200 text-zinc-900 font-mono text-xs font-semibold inline-flex items-center justify-center gap-1.5 border-2 border-zinc-900 neo-brutal-sm cursor-default"
    >
      <Icon className="size-4 shrink-0" style={{ color }} />
      <span className="whitespace-nowrap">{label}</span>
    </motion.li>
  )
}

const MyStackSection = () => {
  return (
    <CardContainer
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.08, ease: "easeOut" }}
      className="h-full flex-col overflow-hidden"
    >
      <div className="flex items-center justify-between px-5 py-3.5 bg-sky-300 border-b-2 border-zinc-900">
        <CardHeader className="flex items-center gap-2.5">
          <BiCode size={22} className="shrink-0" />
          <span>Tech Stack</span>
        </CardHeader>
        <span className="px-2 py-0.5 bg-white border-2 border-zinc-900 font-mono text-[11px] font-bold">
          01
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center p-5 sm:p-6">
        <ul className="flex gap-2.5 flex-wrap justify-center">
          {stackList.map((data, i) => (
            <StackItem {...data} key={data.label} delay={0.12 + i * 0.03} />
          ))}
        </ul>
      </div>
    </CardContainer>
  )
}

export default MyStackSection
