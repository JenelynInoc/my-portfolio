import { ProjectSearch } from "@/components/features/projects/ProjectSearch"

export const metadata = {
  title: "Projects — Jenelyn Inoc",
  description:
    "A collection of projects showcasing skills and experience in web development.",
}

export default function ProjectsPage() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-4 pt-12 text-center sm:px-6">
        <h1 className="text-3xl font-bold sm:text-4xl">My Projects</h1>
        <p className="mt-3 text-muted-foreground">
          A collection of my work showcasing my skills and experience in web
          development.
        </p>
      </section>
      <ProjectSearch />
    </main>
  )
}
