import { AboutHero } from "@/components/features/about/AboutHero"
import { AboutContent } from "@/components/features/about/AboutContent"

export const metadata = {
  title: "About — Jenelyn Inoc",
  description:
    "Learn more about Jenelyn Inoc, her skills, experience, and passion for web development.",
}

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutContent />
    </main>
  )
}
