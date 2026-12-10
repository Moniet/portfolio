"use client"

import { FaHandHoldingHeart } from "react-icons/fa"
import { CardContainer, CardHeader } from "./Card"

const testimonials = [
  {
    quote:
      "Moniet was extremely fast with learning and delivering software on the Gavel team. As a startup we worked on several features, tech stacks, and verticals. Our stack included Wordpress, Next.js, React, and React Native apps to mention a few; Moniet was able to pick up the tech and deliver high quality results in a matter of weeks. We would love to work with him again!",
    name: "Florian Braeuer",
    role: "CTO of Gavel GmbH (YCombinatorlet 21)",
    avatar: "/florian.jpeg",
  },
  {
    name: "Mark Apter",
    role: "CEO, Roomix LTD (Raised $1M)",
    avatar: "/mark.webp",
    quote:
      "Moniet seamlessly migrated our no-code app to a scalable custom platform in just weeks, proactively bringing valuable ideas and suggestions to the table. His landing page revamp led to a 30% boost in conversions. Highly recommended!",
  },
  {
    quote:
      "Moniet hit the ground running and made highly impactful contributions to the company's codebase in a matter of months. He is highly proactive and took the lead to transform our front-end codebase which improved output and DX to a high standard.",
    name: "Jonathan Lamb",
    role: "Engineering Manager at Comatch (Acq. by Malt)",
    avatar: "/jon.jpeg",
  },
  {
    quote:
      "I can't recommend Moniet highly enough, he is a very conscientious self-starter, who was able to work closely with our product manager, designers, and other engineers to deliver an MVP of our student facing checkout experience.",
    name: "David Cheung",
    role: "Lead Engineer at Climb Credit",
    avatar: "/david.jpeg",
  },
  {
    quote:
      "During his tenure we found him to be a self-starter, hardworking and a highly committed team player with strong conceptual knowledge.",
    name: "Arjun Maheswaran",
    role: "CTO of Agara Labs (Acq. by Coinbase)",
    avatar: "/arjun.jpeg",
  },
  {
    quote:
      "Moniet helped us develop a robust front-end for our e-commerce experience. He not only delivered the front-end with clean code in a matter of weeks, but also made architecture improvements that boosted productivity for all the developers on-board. We are grateful for his contributions and could not recommend him enough.",
    name: "Mohit Yadav",
    role: "CTO of BoldCare",
    avatar: "/mohit.jpeg",
  },
  // {
  //   quote:
  //     "We found him sincere, hardworking, technically sound and result oriented during his tenure. Moniet Sawhney has a friendly, outgoing personality, a good sense of humor and works well as part of a team.",
  //   name: "Nayan Mittal",
  //   role: "Founder of Sugoi Labs",
  //   avatar: "/nayan.jpeg",
  // },
  ,
]

const TestimonialGrid = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
      {testimonials.map((item, i) => (
        <article
          key={i}
          className="flex flex-col items-start justify-between border-2 border-zinc-900 bg-[#FAF9F5] p-5 sm:p-6 shadow-[4px_4px_0px_#18181b]"
        >
          <div>
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center size-7 mb-3 bg-rose-300 border-2 border-zinc-900 font-display font-extrabold text-xl leading-none text-zinc-900 pt-1.5"
            >
              “
            </span>
            <p className="text-xs sm:text-sm leading-relaxed text-zinc-900 max-w-prose">
              {item!.quote}
            </p>
          </div>

          <div className="flex gap-3 mt-5 pt-4 w-full items-center border-t-2 border-dashed border-zinc-300">
            <div className="size-10 shrink-0 border-2 border-zinc-900 bg-zinc-800 shadow-[2px_2px_0px_#18181b] overflow-hidden">
              <img
                src={item!.avatar}
                alt={item!.name}
                className="size-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="font-display font-bold text-sm text-zinc-900 leading-tight">
                {item!.name}
              </p>
              <p className="font-mono text-[11px] text-zinc-600 leading-snug mt-0.5">
                {item!.role}
              </p>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="w-full">
      <CardContainer
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="w-full flex-col overflow-hidden"
      >
        <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 bg-rose-300 border-b-2 border-zinc-900">
          <CardHeader className="flex items-center gap-2.5">
            <FaHandHoldingHeart className="size-5 shrink-0" />
            <span>References</span>
          </CardHeader>
          <span className="px-2 py-0.5 bg-white border-2 border-zinc-900 font-mono text-[11px] font-bold">
            04
          </span>
        </div>

        <div className="p-5 sm:p-6">
          <TestimonialGrid />
        </div>
      </CardContainer>
    </section>
  )
}
