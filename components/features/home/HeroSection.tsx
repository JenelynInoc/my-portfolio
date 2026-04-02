import Link from "next/link"
import Image from "next/image"
import { personalInfo } from "@/lib/data"

export function HeroSection() {
  return (
    <section className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl items-center px-6 py-16 lg:px-10">
      <div className="grid w-full items-center gap-10 md:grid-cols-[1fr_auto] md:gap-16 lg:gap-20">
        {/* Left: Text Content */}
        <div className="order-2 md:order-1">
          {/* Large serif heading */}
          <h1
            className="mb-6 font-heading text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl"
          >
            I Am {personalInfo.name.split(" ")[0]}
            <br />
            {personalInfo.name.split(" ").slice(1).join(" ")}
          </h1>

          {/* Role subtitle */}
          <p className="mb-10 text-sm font-medium tracking-[0.15em] text-muted-foreground sm:text-base">
            {personalInfo.role} &amp; Web Developer
          </p>

          {/* CTA row */}
          <div className="flex items-center gap-8">
            {/* HIRE ME button */}
            <Link
              href="/contact"
              className="inline-flex items-center bg-foreground px-8 py-3.5 text-[11px] font-semibold tracking-[0.25em] text-background transition-transform hover:scale-105"
            >
              HIRE ME
            </Link>

            {/* Download CV link */}
            <a
              href="/jenelynresume.docx"
              download
              className="group inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.15em] text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-muted-foreground/40 transition-colors group-hover:border-foreground">
                <svg
                  className="h-3 w-3"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </svg>
              </span>
              Download CV
            </a>
          </div>
        </div>

        {/* Right: Profile Image */}
        <div className="order-1 flex justify-center md:order-2 md:justify-end">
          <div className="relative">
            {/* Main image container */}
            <div className="relative h-[340px] w-[280px] overflow-hidden bg-muted sm:h-[400px] sm:w-[320px] lg:h-[480px] lg:w-[380px]">
              <Image
                src="/ficture.jpg"
                alt={personalInfo.name}
                fill
                priority
                className="object-cover object-center"
              />
            </div>

          </div>
        </div>
      </div>

      {/* Scroll indicator dots */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 md:flex">
        <span className="h-2 w-2 rounded-full bg-foreground" />
        <span className="h-2 w-2 rounded-full bg-foreground/20" />
        <span className="h-2 w-2 rounded-full bg-foreground/20" />
      </div>
    </section>
  )
}
