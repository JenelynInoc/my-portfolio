import Link from "next/link"
import { MapPin } from "lucide-react"
import { personalInfo } from "@/lib/data"

const pageLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

const resourceLinks = [
  { href: personalInfo.social.github, label: "GitHub Repos", external: true },
  { href: "/blog", label: "Blog" },
]

const connectLinks = [
  { href: personalInfo.social.linkedin, label: "LinkedIn" },
  { href: personalInfo.social.github, label: "GitHub" },
  { href: personalInfo.social.twitter, label: "Twitter" },
  { href: personalInfo.social.facebook, label: "Facebook" },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      {/* CTA Banner */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl bg-gradient-to-br from-neutral-900 to-neutral-800 px-8 py-14 text-center dark:from-neutral-800 dark:to-neutral-900">
          <h2 className="mb-4 text-2xl font-bold text-white sm:text-3xl">
            Need help building something?
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-sm text-neutral-400 sm:text-base">
            Whether you&apos;re searching for a dedicated partner to develop your
            project or simply need expert support, I&apos;m here to help.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-900 transition-transform hover:scale-105"
          >
            Get in Touch
          </Link>
        </div>
      </div>

      {/* Footer columns */}
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 pb-8 sm:px-6 md:grid-cols-4">
        {/* Brand */}
        <div>
          <h3 className="text-base font-bold">{personalInfo.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{personalInfo.role}</p>
          <p className="mt-2 flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 text-green-500" />
            {personalInfo.location}
          </p>
        </div>

        {/* Pages */}
        <div>
          <h4 className="mb-3 text-sm font-semibold">Pages</h4>
          <ul className="space-y-2">
            {pageLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="mb-3 text-sm font-semibold">Resources</h4>
          <ul className="space-y-2">
            {resourceLinks.map((link) => (
              <li key={link.label}>
                {"external" in link ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Connect */}
        <div>
          <h4 className="mb-3 text-sm font-semibold">Connect</h4>
          <ul className="space-y-2">
            {connectLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-border">
        <p className="py-6 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
