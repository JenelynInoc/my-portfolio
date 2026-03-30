import { HeroSection } from "@/components/features/home/HeroSection"
import { RecentProjects } from "@/components/features/home/RecentProjects"

export const metadata = {
  title: "Jenelyn Inoc — IT Student & Web Developer",
  description:
    "Portfolio of Jenelyn Inoc, an IT student passionate about building modern web applications.",
}

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <RecentProjects />
    </main>
  )
}
