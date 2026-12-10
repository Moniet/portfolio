import Nav from "@/components/Nav/Nav"
import "./globals.css"
import { Bricolage_Grotesque, JetBrains_Mono, Karla } from "next/font/google"
import type { Metadata } from "next/types"

const karla = Karla({
  subsets: ["latin"],
  variable: "--font-karla",
})

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-bricolage",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
})

export const metadata: Metadata = {
  title: "Moniet Sawhney : Full-stack JavaScript Developer",
  description:
    "Moniet Sawhney is a highly experienced full-stack developer with an expertise in building React and Node.js applications",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${karla.variable} ${bricolage.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans text-zinc-900 bg-[#EFF4FF] bg-dot-grid antialiased selection:bg-yellow-300 selection:text-zinc-900">
        <div className="mx-auto w-full max-w-[960px] pb-24">
          <Nav />
          {children}
        </div>
      </body>
    </html>
  )
}
