"use client"

import AboutMeSection from "./HomePage/AboutMeSection"
import MyStackSection from "./HomePage/MyStackSection"
import WorkExperienceSection from "./HomePage/WorkExperienceSection"
import MyWorkSection from "./HomePage/MyWorkSection"
import CircleCursor from "@/components/CustomCursor"
import Testimonials from "@/components/Testimonials"
import { ReactLenis } from "lenis/react"
import Memphis from "./Memphis"

export default function Home() {
  return (
    <>
      <ReactLenis root className="max-w-screen overflow-x-clip">
        <main className="static">
          <div className="flex flex-col gap-6 w-full px-4 pt-6 mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              <div className="md:col-span-7">
                <AboutMeSection />
              </div>
              <div className="md:col-span-5">
                <MyStackSection />
              </div>
            </div>
            <WorkExperienceSection />
            <MyWorkSection />
            <Testimonials />
          </div>
        </main>

        <CircleCursor
          bgColor="rgba(99, 102, 241, 0.8)"
          size={22}
          hoverScale={2.4}
          opacityOnHover={0.65}
        />
      </ReactLenis>
      <Memphis />
    </>
  )
}
