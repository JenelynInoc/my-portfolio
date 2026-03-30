import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getFeaturedProjects } from "@/lib/data"

export function RecentProjects() {
  const featured = getFeaturedProjects()

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">Recent Projects</h2>
          <p className="mt-2 text-muted-foreground">
            A few highlights from my recent work.
          </p>
        </div>
        <Link
          href="/projects"
          className="hidden items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:flex"
        >
          View all <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((project) => (
          <Card
            key={project.id}
            className="group overflow-hidden border-border/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            {/* Image placeholder */}
            <div className="aspect-video bg-gradient-to-br from-muted to-muted/50 p-6">
              <div className="flex h-full items-center justify-center text-3xl font-bold text-muted-foreground/30">
                {project.title.charAt(0)}
              </div>
            </div>
            <CardContent className="p-5">
              <h3 className="mb-2 text-lg font-semibold group-hover:text-primary">
                {project.title}
              </h3>
              <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.slice(0, 3).map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Link
        href="/projects"
        className="mt-6 flex items-center justify-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:hidden"
      >
        View all projects <ArrowRight className="h-4 w-4" />
      </Link>
    </section>
  )
}
