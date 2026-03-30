import { ContactInfo } from "@/components/features/contact/ContactInfo"
import { ContactForm } from "@/components/features/contact/ContactForm"

export const metadata = {
  title: "Contact — Jenelyn Inoc",
  description:
    "Get in touch with Jenelyn Inoc for project inquiries, collaborations, or just to say hello.",
}

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold sm:text-4xl">
          Let&apos;s get in touch!
        </h1>
        <p className="mt-3 text-muted-foreground">
          You can reach me at the following
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <ContactInfo />
        <ContactForm />
      </div>
    </main>
  )
}
