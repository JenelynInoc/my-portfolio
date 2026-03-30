import { Briefcase, GraduationCap } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { personalInfo, skills, experiences } from "@/lib/data"

export function AboutContent() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left: About text + skills */}
        <div className="lg:col-span-2">
          <Card className="border-border/50">
            <CardContent className="p-6 sm:p-8">
              <h2 className="mb-6 flex items-center gap-2 text-xl font-bold">
                <GraduationCap className="h-5 w-5" />
                About
              </h2>
              <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {personalInfo.aboutBio.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              {/* Tech Stack */}
              <h3 className="mb-4 mt-8 text-base font-semibold">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge
                    key={skill.name}
                    variant="secondary"
                    className="px-3 py-1 text-xs"
                  >
                    {skill.name}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Experience */}
        <div>
          <Card className="border-border/50">
            <CardContent className="p-6 sm:p-8">
              <h2 className="mb-6 flex items-center gap-2 text-xl font-bold">
                <Briefcase className="h-5 w-5" />
                Experience
              </h2>
              <div className="space-y-6">
                {experiences.map((exp, i) => (
                  <div key={i} className="relative pl-6">
                    {/* Timeline dot + line */}
                    <div className="absolute left-0 top-1.5 h-3 w-3 rounded-full border-2 border-primary bg-background" />
                    {i < experiences.length - 1 && (
                      <div className="absolute bottom-0 left-[5px] top-5 w-px bg-border" />
                    )}
                    <h3 className="text-sm font-semibold">{exp.role}</h3>
                    <p className="text-xs text-muted-foreground">
                      {exp.company} · {exp.type}
                    </p>
                    <Badge variant="outline" className="mt-2 text-xs">
                      {exp.period}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
