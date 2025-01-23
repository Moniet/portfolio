"use client"

import { AnimatePresence } from "motion/react"
import AboutMeSection from "./HomePage/AboutMeSection"
import MyStackSection from "./HomePage/MyStackSection"
import WorkExperienceSection from "./HomePage/WorkExperienceSection"
import MyWorkSection from "./HomePage/MyWorkSection"
import CircleCursor from "@/components/CustomCursor"
import HomePageSkeleton from "./HomePage/HomePageSkeleton"
import Testimonials from "@/components/Testimonials"
import { ReactLenis } from "lenis/react"
import Memphis from "./Memphis"

export default function Home() {
  return (
    <>
      <ReactLenis root className="max-w-screen overflow-x-hidden">
        <main>
          <AnimatePresence>
            <HomePageSkeleton />
          </AnimatePresence>
          <div className="flex min-h-screen w-full justify-start px-4 flex-wrap mx-auto z-1 p-1">
            <div className="flex max-md:flex-col">
              <AboutMeSection />
              <MyStackSection />
            </div>
            <WorkExperienceSection />
            <MyWorkSection />
            <Testimonials />
          </div>
        </main>

        <CircleCursor
          bgColor="rgba(0, 55, 255, 0.5)"
          delay={0.4}
          borderColor="transparent"
        />
      </ReactLenis>
      <Memphis />
    </>
  )
}
