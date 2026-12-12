import { CardContainer, CardHeader } from "@/components/Card"
import React, { useEffect, useState } from "react"
import { AnimatePresence, LayoutGroup, motion } from "motion/react"
import { FaAngleRight, FaWrench } from "react-icons/fa"
import { FiArrowUpRight } from "react-icons/fi"
import { RxCross2 } from "react-icons/rx"

const experienceList = [
  {
    id: "DesignPop",
    role: "Founder & Lead Software Engineer",
    location: "",
    company: "DesignPop",
    logo: "/dp-logo.png",
    dates: {
      from: "2024-11-01",
      to: "Present",
    },
    responsibilities: [
      "Helping early-stage founders bring their ideas to life as a full-stack engineer. Taking the idea from wireframe to fully-developed, production ready app.",
      // "Working with thcan e UX to spec-out designs and usign React and Tailwind to build UIs.",
      "Deployments and backend development using Node.js, Hono.js AWS, and Cloudflare.",
      "Fine-tuning small language models with Fireworks domain-specific knowledge to match frontier output at a fraction of the cost.",
      "Building complex agentic orchestration using AI SDK, RAG, and custom harnesses for MVPs.",
    ],
    summary: "",
  },
  {
    id: "instaapply",
    role: "Founding Engineer",
    location: "",
    company: "InstaApply",
    logo: "/instaapply-logo.png",
    dates: {
      from: "2023-09-01",
      to: "2024-11-01",
    },
    responsibilities: [
      "Lead full-stack development & maintenance of chrome extension and website, achieving 100% uptime",
      "Implemented SEO strategy that increased traffic by 10 times, with long tail keywords and on-page optimization",
      "Researched & improved UX using DataDog + Clarity analytics, increasing landing page conversions by 30%",
    ],
    summary: "",
  },
  {
    id: "gavel",
    role: "Senior Full-Stack Developer",
    location: "",
    company: "Gavel GmbH",
    logo: "/gavel.jpeg",
    dates: {
      from: "2023-03-01",
      to: "2023-09-01",
    },
    responsibilities: [
      "Lead Web and Mobile app development, implemented realtime APIs supporting 20K+ daily users with 99% uptime",
      "Played a major role in product pivot, implementing complex interactions & animations for React Native application",
      "Helped build Wordpress plugin which integrated Gavel's realtime bidding / selling application on WP websites",
    ],
    summary: "",
  },
  {
    id: "comatch",
    role: "Senior Front-end Engineer",
    location: "",
    company: "Comatch",
    logo: "/comatch.jpeg",
    dates: {
      from: "2021-10-01",
      to: "2023-02-01",
    },
    responsibilities: [
      "Lead front-end development as part of the Contact team, provided mentorship & conducted detailed code reviews",
      "Maintained company design system; introduced CI/CD automation with completely nullified conflicts & improved DX",
      "Spearheaded changes company's front-end architecture while upgrading React (16-18); improved velocity by 2x",
    ],
    summary: "",
  },
  {
    id: "climb-credit",
    role: "Front-end Engineer",
    location: "",
    company: "Climb Credit",
    logo: "/climb.jpeg",
    dates: {
      from: "2021-01-01",
      to: "2021-10-01",
    },
    responsibilities: [
      "Lead the development of the student loan application which processed millions of dollars of revenue in the first month",
      "Integrated legacy 3rd party fin-tech APIs, modified source code to integrated it seamlessly with React",
      "Introduced architecture patterns using Styled Components which improved front-end development velocity",
    ],
    summary: "",
  },
  {
    id: "agara-labs",
    role: "Front-end Developer",
    location: "",
    company: "Agara Labs",
    logo: "/agara.jpeg",
    dates: {
      from: "2020-03-01",
      to: "2020-12-01",
    },
    responsibilities: [
      "Ownership of data-viz dashboard which helped customers understand how our AI was resolving customer-care issues",
      "Visualizing millions of data-points with React & D3.js for large clients like Johnson & Johnson and P&G group",
      "Maintained legacy front-ends using React, SASS and BEM methology",
    ],
    summary: "",
  },
  {
    id: "sugoi-labs",
    role: "Full-stack Developer (front-end focus)",
    location: "",
    company: "Sugoi Labs",
    logo: "/sugoi.jpeg",
    dates: {
      from: "2019-10-01",
      to: "2020-03-01",
    },
    responsibilities: [
      "Developed & Designed Full-Stack JavaScript + React Native apps for customers; delivered client MVPs in 1 month",
      "Took product ownership as well as the front-end for company tool. Implemented complex state logic with Redux",
      "Took ownership of maintaining AWS EC2 instances as well as integrating Amazon Rekognition AI into client MVPs",
    ],
    summary: "",
  },
  {
    id: "chingu",
    role: "Internship",
    location: "",
    company: "Chingu Labs",
    logo: "/chingu.jpeg",
    dates: {
      from: "2019-08-01",
      to: "2019-10-01",
    },
    responsibilities: [
      "Developed & Designed Full-Stack JavaScript + React Native apps for customers; delivered client MVPs in 1 month",
      "Took product ownership as well as the front-end for company tool. Implemented complex state logic with Redux",
      "Took ownership of maintaining AWS EC2 instances as well as integrating Amazon Rekognition AI into client MVPs",
    ],
    summary: "",
  },
]

const formatDate = (date: string) =>
  date.toLowerCase().includes("present")
    ? "Present"
    : Intl.DateTimeFormat("en", {
        month: "short",
        year: "numeric",
      }).format(new Date(date))

const cardSpring = {
  type: "spring" as const,
  stiffness: 360,
  damping: 32,
  mass: 0.9,
}

const Overlay = ({ onClick }: { onClick: () => void }) => {
  return (
    <motion.div
      onClick={onClick}
      className="fixed inset-0 z-modal bg-zinc-900/45 backdrop-blur-[2px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    />
  )
}

type ExperienceItem = (typeof experienceList)[0]

const CardHeaderContent = ({
  id,
  logo,
  company,
  location,
  role,
  dates,
  shared = true,
  isModal = false,
}: Pick<
  ExperienceItem,
  "id" | "logo" | "company" | "location" | "role" | "dates"
> & { shared?: boolean; isModal?: boolean }) => {
  const layoutProps = shared ? { layout: "position" as const } : {}

  return (
    <>
      <div className="w-full flex items-start justify-between gap-2">
        <motion.div
          {...layoutProps}
          layoutId={shared ? `work-header-${id}` : undefined}
          transition={cardSpring}
          className="flex gap-2.5 justify-start items-center min-w-0"
        >
          <div className=" size-9 border-2 border-zinc-900 bg-white shadow-[2px_2px_0px_#18181b] shrink-0 flex items-center justify-center">
            <img
              src={logo}
              alt={`${company} logo`}
              className="size-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <h3 className="font-display font-bold text-base text-zinc-900 text-left leading-tight truncate">
              {company}
            </h3>
            {location && (
              <small className="font-mono text-[11px] text-zinc-600 block">
                {location}
              </small>
            )}
          </div>
        </motion.div>

        {!isModal && (
          <span className="size-6 shrink-0 flex items-center justify-center border-2 border-zinc-900 bg-white text-zinc-900 group-hover:bg-yellow-300 transition-colors duration-150">
            <FiArrowUpRight size={14} />
          </span>
        )}
      </div>

      <motion.p
        {...layoutProps}
        layoutId={shared ? `work-role-${id}` : undefined}
        transition={cardSpring}
        className="text-sm font-medium text-zinc-800 leading-snug text-left mt-1"
      >
        {role}
      </motion.p>

      <motion.span
        {...layoutProps}
        layoutId={shared ? `work-dates-${id}` : undefined}
        transition={cardSpring}
        className="inline-block px-2 py-0.5 bg-white border border-zinc-900 font-mono text-[11px] font-semibold text-zinc-800"
      >
        {formatDate(dates.from)} – {formatDate(dates.to)}
      </motion.span>
    </>
  )
}

const WorkExperienceGridCard = ({
  item,
  isSelected,
  isReturning,
  onSelect,
  onReturnComplete,
}: {
  item: ExperienceItem
  isSelected: boolean
  isReturning: boolean
  onSelect: (id: string) => void
  onReturnComplete: () => void
}) => {
  return (
    <div
      className={`h-full work-experience-item ${
        isReturning ? "relative z-20" : "relative z-1"
      }`}
    >
      {isSelected ? (
        <div
          aria-hidden="true"
          className="invisible pointer-events-none flex flex-col gap-2 items-start justify-between p-4 w-full h-full border-2 border-zinc-900 bg-[#FAF9F5]"
        >
          <CardHeaderContent {...item} shared={false} />
        </div>
      ) : (
        <motion.div
          layoutId={`work-card-${item.id}`}
          transition={cardSpring}
          whileHover={{ x: -2, y: -2 }}
          whileTap={{ x: 1, y: 1 }}
          onClick={() => onSelect(item.id)}
          onLayoutAnimationComplete={() => {
            if (isReturning) onReturnComplete()
          }}
          className="group cursor-pointer flex flex-col gap-2 items-start justify-between p-4 w-full h-full border-2 border-zinc-900 bg-[#FAF9F5] hover:bg-yellow-50 shadow-[3px_3px_0px_#18181b] hover:shadow-[5px_5px_0px_#18181b] transition-[box-shadow,background-color] duration-150"
        >
          <CardHeaderContent {...item} />
        </motion.div>
      )}
    </div>
  )
}

const WorkExperienceModal = ({
  item,
  onClose,
}: {
  item: ExperienceItem
  onClose: () => void
}) => {
  return (
    <div className="fixed inset-0 z-modal flex items-center justify-center p-4 pointer-events-none">
      <motion.div
        layoutId={`work-card-${item.id}`}
        transition={cardSpring}
        className="pointer-events-auto relative w-full max-w-[540px] flex flex-col gap-2.5 items-start justify-start p-6 sm:p-8 border-2 border-zinc-900 bg-[#FAF9F5] shadow-[8px_8px_0px_#18181b] cursor-default"
      >
        <CardHeaderContent {...item} isModal />

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{
            opacity: 1,
            y: 0,
            transition: { delay: 0.1, duration: 0.22, ease: "easeOut" },
          }}
          exit={{
            opacity: 0,
            y: 4,
            transition: { duration: 0.1, ease: "easeIn" },
          }}
          className="w-full pt-3 mt-2 border-t-2 border-dashed border-zinc-900 max-h-[55vh] overflow-y-auto"
        >
          <div className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-900 mb-2">
            Key Responsibilities
          </div>
          <ul className="space-y-2.5 pb-1">
            {item.responsibilities.map((text, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -6 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  transition: {
                    delay: 0.12 + i * 0.035,
                    duration: 0.2,
                    ease: "easeOut",
                  },
                }}
                exit={{ opacity: 0, transition: { duration: 0.08 } }}
                className="text-zinc-800 text-xs sm:text-sm leading-relaxed max-w-prose flex items-start gap-2"
              >
                <span className="inline-flex items-center justify-center size-4 shrink-0 mt-0.5 bg-yellow-300 border border-zinc-900 text-zinc-900">
                  <FaAngleRight size={9} />
                </span>
                <p className="whitespace-pre-line">{text}</p>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.button
          aria-label="Exit detail view"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: 1,
            scale: 1,
            transition: { delay: 0.12, duration: 0.18, ease: "easeOut" },
          }}
          exit={{
            opacity: 0,
            scale: 0.8,
            transition: { duration: 0.1, ease: "easeIn" },
          }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="cursor-pointer bg-rose-400 hover:bg-rose-500 text-zinc-900 border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] absolute -top-3.5 -right-3.5 size-9 flex items-center justify-center"
          onClick={onClose}
        >
          <span className="pointer-events-none w-fit h-fit flex m-auto">
            <RxCross2 size={18} />
          </span>
        </motion.button>
      </motion.div>
    </div>
  )
}

const items = experienceList

const WorkExperienceSection = () => {
  const [selected, setSelected] = useState<null | string>(null)
  const [returningId, setReturningId] = useState<null | string>(null)
  const selectedItem = items.find((item) => item.id === selected) ?? null

  const handleClose = () => {
    if (selected) setReturningId(selected)
    setSelected(null)
  }

  useEffect(() => {
    if (!selected) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setReturningId(selected)
        setSelected(null)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [selected])

  return (
    <LayoutGroup>
      <CardContainer
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="w-full flex-col overflow-hidden"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-6 py-3.5 bg-yellow-300 border-b-2 border-zinc-900">
          <CardHeader className="flex items-center gap-2.5">
            <FaWrench size={18} className="shrink-0" />
            <span>Work Experience</span>
          </CardHeader>
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline font-mono text-[11px] font-semibold text-zinc-800">
              Click any role for details
            </span>
            <span className="px-2 py-0.5 bg-white border-2 border-zinc-900 font-mono text-[11px] font-bold">
              02
            </span>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full">
            {items.map((item) => (
              <WorkExperienceGridCard
                key={item.id}
                item={item}
                isSelected={selected === item.id}
                isReturning={returningId === item.id}
                onSelect={(id) => {
                  setReturningId(null)
                  setSelected(id)
                }}
                onReturnComplete={() => setReturningId(null)}
              />
            ))}
          </div>
        </div>
      </CardContainer>

      <AnimatePresence>
        {selectedItem && <Overlay key="overlay" onClick={handleClose} />}
      </AnimatePresence>

      <AnimatePresence>
        {selectedItem && (
          <WorkExperienceModal
            key={selectedItem.id}
            item={selectedItem}
            onClose={handleClose}
          />
        )}
      </AnimatePresence>
    </LayoutGroup>
  )
}

export default WorkExperienceSection
