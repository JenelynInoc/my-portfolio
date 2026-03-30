"use client"

import { useState } from "react"
import { Send } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const MAX_MESSAGE_LENGTH = 500

export function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  function handleInputChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target
    if (name === "message" && value.length > MAX_MESSAGE_LENGTH) return
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // In a real app, this would send data to an API
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ firstName: "", lastName: "", email: "", message: "" })
    }, 3000)
  }

  return (
    <Card className="border-border/50">
      <CardContent className="p-6 sm:p-8">
        <h3 className="mb-2 text-xl font-bold">Let&apos;s get in touch</h3>
        <p className="mb-6 text-sm text-muted-foreground">
          Whether you have a project in mind or just want to connect, I&apos;d
          love to hear from you. Feel free to reach out for any inquiries or
          collaborations.
        </p>

        {submitted ? (
          <div className="rounded-lg bg-green-50 p-6 text-center dark:bg-green-900/20">
            <p className="font-semibold text-green-700 dark:text-green-400">
              ✅ Message sent successfully!
            </p>
            <p className="mt-1 text-sm text-green-600 dark:text-green-500">
              I&apos;ll get back to you soon.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="firstName"
                  className="mb-1.5 block text-sm font-medium"
                >
                  First Name
                </label>
                <Input
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                  placeholder="Jenelyn"
                />
              </div>
              <div>
                <label
                  htmlFor="lastName"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Last Name
                </label>
                <Input
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                  placeholder="Inoc"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium"
              >
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="you@example.com"
              />
            </div>
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="message" className="text-sm font-medium">
                  How can I help you?
                </label>
                <span className="text-xs text-muted-foreground">
                  Max {MAX_MESSAGE_LENGTH} characters
                </span>
              </div>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={4}
                placeholder="Write your message here..."
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring resize-none"
              />
              <p className="mt-1 text-right text-xs text-muted-foreground">
                {formData.message.length}/{MAX_MESSAGE_LENGTH}
              </p>
            </div>
            <Button type="submit" className="w-full" size="lg">
              <Send className="mr-2 h-4 w-4" />
              Send Message
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  )
}
