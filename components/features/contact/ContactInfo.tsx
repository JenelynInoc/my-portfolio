import { Mail, Phone, Clock, MessageCircle } from "lucide-react"
import { personalInfo } from "@/lib/data"

const contactCards = [
  {
    icon: Mail,
    title: "Email",
    value: personalInfo.email,
    note: "I usually email you back within an hour.",
    noteIcon: MessageCircle,
  },
  {
    icon: Phone,
    title: "Phone",
    value: personalInfo.phone,
    note: "I'm available weekdays from 9AM to 6PM.",
    noteIcon: Clock,
  },
]

export function ContactInfo() {
  return (
    <div className="space-y-4">
      {contactCards.map((card) => (
        <div
          key={card.title}
          className="rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 p-6 text-white dark:from-neutral-800 dark:to-neutral-900"
        >
          <div className="mb-3 flex items-center gap-2">
            <card.icon className="h-5 w-5" />
            <h3 className="text-lg font-semibold">{card.title}</h3>
          </div>
          <p className="mb-2 text-sm text-neutral-200">{card.value}</p>
          <p className="flex items-center gap-1.5 text-xs text-neutral-400">
            <card.noteIcon className="h-3.5 w-3.5" />
            {card.note}
          </p>
        </div>
      ))}

      <div className="rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 p-6 text-white dark:from-neutral-800 dark:to-neutral-900">
        <div className="mb-3 flex items-center gap-2">
          <MessageCircle className="h-5 w-5" />
          <h3 className="text-lg font-semibold">Connect with me</h3>
        </div>
        <div className="flex gap-3">
          {Object.entries(personalInfo.social).map(([name, url]) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-neutral-700/50 px-3 py-1.5 text-xs capitalize text-neutral-300 transition-colors hover:bg-neutral-700 hover:text-white"
            >
              {name}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
