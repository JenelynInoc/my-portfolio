import Image from "next/image"
import { personalInfo } from "@/lib/data"

export function AboutHero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <div className="flex flex-col items-center text-center">
        {/* Profile photo */}
        <div className="relative h-36 w-36 overflow-hidden rounded-full border-4 border-background shadow-xl sm:h-44 sm:w-44">
          <Image
            src="/profile.jpg"
            alt={personalInfo.name}
            fill
            priority
            className="object-cover object-center"
          />
        </div>

        {/* Name & role */}
        <h1 className="mt-6 text-2xl font-bold sm:text-3xl">{personalInfo.name}</h1>
        <p className="mt-1 text-sm text-muted-foreground sm:text-base">{personalInfo.role}</p>
      </div>
    </section>
  )
}
