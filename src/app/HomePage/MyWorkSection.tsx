import { CardContainer, CardHeader } from "@/components/Card"
import React from "react"
import Image from "next/image"
import { FaCodeBranch } from "react-icons/fa"
import { FiArrowUpRight } from "react-icons/fi"

const projects = [
  {
    banner: "https://pub-b7c7de69b6d641409d911c7e3fe4734f.r2.dev/roomix.webp",
    title: "Roomix",
    summary: "Toddler furniture made to order.",
    url: "https://www.roomix.com",
    domain: "roomix.com",
    role: ["AI Engineer", "Backend Development"],
  },
  {
    banner:
      "https://pub-b7c7de69b6d641409d911c7e3fe4734f.r2.dev/instaapply-og.jpg",
    title: "InstaApply",
    summary: "Suite of tools making job hunting way easier!",
    url: "https://www.instaapply.co",
    domain: "instaapply.co",
    role: ["Founding Engineer", "Full-Stack Development", "SLM fine-tuning"],
  },
  {
    banner: "/blocs.png",
    title: "Blocs Widgets",
    summary: "Notion widgets for habit tracking",
    url: "https://blocs.me",
    domain: "blocs.me",
    role: ["UI Design", "Full-Stack Development", "Marketing"],
  },
  {
    banner: "/noise.webp",
    title: "ReactNoise",
    summary: "React lib for noisy textures",
    url: "https://github.com/Moniet/react-noise",
    domain: "github.com/Moniet/react-noise",
    role: ["Open Source", "Front-end Development", "React", "Typescript"],
  },
  {
    banner: "/framerlib.png",
    title: "FramerLib",
    summary: "Code Components for Framer",
    url: "https://framer-components-frontend.vercel.app/",
    domain: "framerlib.com",
    role: ["Full-Stack Development", "UI Design", "Open Source"],
  },
  {
    banner: "/phoenix.png",
    title: "Phoenix Medical Systems",
    summary: "Website + Tina CMS for Medical Company",
    url: "https://phoenixmedicalsystems.com",
    domain: "phoenixmedicalsystems.com",
    role: ["UI Design", "Front-End Development"],
  },
]

type WorkItemProps = (typeof projects)[0] & { index: number }

const WorkItem = ({
  banner,
  title,
  summary,
  url,
  domain,
  role,
  index,
}: WorkItemProps) => {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      style={{ "--card-index": index } as React.CSSProperties}
      className="group w-full mx-auto sticky left-0 top-[calc(148px_+_var(--card-index)_*_14px)] sm:top-[calc(120px_+_var(--card-index)_*_14px)] max-w-[640px] border-2 border-zinc-900 bg-white neo-brutal-md overflow-hidden"
    >
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 bg-[#FAF9F5] border-b-2 border-zinc-900">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-rose-400 border border-zinc-900" />
          <span className="size-2.5 rounded-full bg-yellow-300 border border-zinc-900" />
          <span className="size-2.5 rounded-full bg-emerald-400 border border-zinc-900" />
        </div>
        <span className="font-mono text-[11px] font-semibold text-zinc-700 truncate">
          {domain}
        </span>
        <span className="font-mono text-[11px] font-bold text-zinc-900">
          0{index + 1}
        </span>
      </div>

      <div className="p-3 sm:p-4 bg-white">
        <div className="overflow-hidden w-full aspect-[16/9] border-2 border-zinc-900 bg-zinc-100">
          <Image
            alt={`Visual for ${title} project: ${summary}`}
            width={1920}
            height={1080}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            src={banner}
          />
        </div>
      </div>

      <div className="bg-[#FAF9F5] border-t-2 border-zinc-900">
        <div className="flex items-center justify-between gap-4 px-4 py-3.5">
          <div className="min-w-0">
            <h3 className="font-display font-bold text-base sm:text-lg text-zinc-900 leading-tight">
              {title}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-700 mt-1">{summary}</p>
          </div>
          <span className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 bg-white group-hover:bg-emerald-300 border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] font-mono text-xs font-bold text-zinc-900 transition-colors duration-150">
            Visit
            <FiArrowUpRight size={14} />
          </span>
        </div>

        {role.length > 0 && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 px-4 py-2.5 border-t border-dashed border-zinc-400 bg-white/70 font-mono text-[11px] font-medium text-zinc-700">
            {role.map((item, i) => (
              <React.Fragment key={item}>
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className="text-emerald-600 text-[8px] leading-none select-none"
                  >
                    ◆
                  </span>
                )}
                <span>{item}</span>
              </React.Fragment>
            ))}
          </div>
        )}
      </div>
    </a>
  )
}

const MyWorkSection = () => {
  return (
    <CardContainer
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="w-full flex-col"
    >
      <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 bg-emerald-300 border-b-2 border-zinc-900">
        <CardHeader className="flex items-center gap-2.5">
          <FaCodeBranch size={18} className="shrink-0" />
          <span>Notable Projects</span>
        </CardHeader>
        <span className="px-2 py-0.5 bg-white border-2 border-zinc-900 font-mono text-[11px] font-bold">
          03
        </span>
      </div>

      <div className="flex flex-col items-center gap-6 p-5 pt-5 sm:p-8 pb-15">
        {projects.map((item, i) => (
          <WorkItem key={item.title} index={i} {...item} />
        ))}
      </div>
    </CardContainer>
  )
}

export default MyWorkSection
