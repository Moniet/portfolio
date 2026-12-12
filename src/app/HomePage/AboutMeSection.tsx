"use client"

import { CardContainer } from "@/components/Card"
import Paragraph from "@/components/Paragraph"
import { motion } from "motion/react"
import { IconType } from "react-icons"
import { BiLogoReact, BiLogoTypescript, BiSolidPhoneCall } from "react-icons/bi"
import classnames from "classnames"
import Image from "next/image"
import { FaArrowCircleDown } from "react-icons/fa"
import { getCalApi } from "@calcom/embed-react"
import { useEffect } from "react"

const Avatar = () => {
  return (
    <div className="relative flex flex-col items-center">
      <motion.div
        className="rounded-full overflow-visible bg-yellow-300 aspect-square w-28 h-28 flex items-center justify-center border-2 border-zinc-900 shadow-[4px_4px_0px_#18181b]"
        initial={{ scale: 0.9, rotate: -4 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
      >
        <Image
          width={300}
          height={300}
          src="/avatar.png"
          alt="Profile Picture"
          className="rounded-full h-[115%] object-cover mt-1 -translate-y-[8.4%]"
        />
      </motion.div>
      <span className="-mt-3 relative z-10 -rotate-2 px-2.5 py-0.5 bg-white border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-900">
        Full-Stack • AI Engineer
      </span>
    </div>
  )
}

const InlineTech = ({
  Icon,
  label,
  className = "",
}: {
  Icon: IconType
  label: string
  className?: string
}) => (
  <span className="inline-flex items-center gap-1 px-1.5 py-0.2 mx-0.5 align-baseline bg-[#FAF9F5] border border-zinc-900 font-mono text-[0.82em] font-semibold text-zinc-900">
    <Icon size={14} className={classnames("shrink-0", className)} />
    {label}
  </span>
)

const AboutMeSection = () => {
  useEffect(() => {
    ;(async function () {
      const cal = await getCalApi({ namespace: "30min" })
      cal("ui", { hideEventTypeDetails: false, layout: "month_view" })
    })()
  }, [])

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="h-full"
    >
      <CardContainer className="w-full h-full flex-col justify-between p-6 sm:p-8">
        <div className="flex flex-col items-center text-center gap-5">
          <Avatar />

          <div className="space-y-3">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-zinc-900">
              Hey there{" "}
              <motion.span
                style={{ display: "inline-block" }}
                animate={{ rotate: [0, 22, -8, 22, 0] }}
                transition={{
                  repeat: Infinity,
                  repeatDelay: 4,
                  duration: 0.8,
                  delay: 1.5,
                }}
              >
                👋
              </motion.span>
            </h2>

            <Paragraph className="text-sm sm:text-[15px] leading-relaxed text-zinc-800 max-w-prose mx-auto text-balance tracking-normal">
              I&#39;m a full-stack developer with expertise in{" "}
              <InlineTech
                Icon={BiLogoReact}
                label="React"
                className="text-sky-600"
              />{" "}
              and{" "}
              <InlineTech
                Icon={BiLogoTypescript}
                label="TypeScript"
                className="text-blue-600"
              />{" "}
              development. As the founder{" "}
              <a
                href="https://designpop.site"
                target="_blank"
                className="text-pink-600 font-bold"
              >
                @DesignPop,
              </a>{" "}
              I&#39;ve gained an expertise in <b>AI engineering</b> and{" "}
              <b>model fine-tuning</b> while building MVPs for clients. Taking
              on product-facing roles, I&#39;m a stickler for performance,
              design and user experience.
            </Paragraph>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 justify-center mt-6 pt-5 border-t-2 border-dashed border-zinc-300">
          <a
            href="https://pub-b7c7de69b6d641409d911c7e3fe4734f.r2.dev/moniet-software-engineering-cv.pdf"
            aria-label="Download Resume"
            download
            className="px-5 py-2.5 font-display font-bold text-sm text-zinc-900 bg-sky-300 hover:bg-sky-400 flex items-center justify-center gap-2 border-2 border-zinc-900 neo-brutal-sm"
          >
            <FaArrowCircleDown size={14} className="pointer-events-none" />
            Resume
          </a>
          <button
            // href={`mailto:hello@moniet.dev?subject='We are looking to hire you'&body='Hi Moniet,We would love to hire you for our project. It is an {mvp/landing page/etc.} and expected timeline is about {X}weeks. We would be delighted to continue the discussion and see how you can help with our vision. Best,{Your Name}`}
            data-cal-namespace="30min"
            data-cal-link="moniet/30min"
            aria-label="Hire Me. Book a call now."
            className="px-5 py-2.5 font-display font-bold text-sm text-zinc-900 bg-yellow-300 hover:bg-yellow-400 flex items-center justify-center gap-2 border-2 border-zinc-900 neo-brutal-sm"
          >
            <BiSolidPhoneCall size={14} className="pointer-events-none" />
            Hire Me
          </button>
        </div>
      </CardContainer>
    </motion.section>
  )
}

export default AboutMeSection
