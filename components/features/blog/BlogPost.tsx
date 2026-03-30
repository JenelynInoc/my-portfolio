import Link from "next/link"
import { ArrowLeft, Calendar, Clock } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { type BlogPost as BlogPostType } from "@/lib/data"

interface BlogPostProps {
  post: BlogPostType
}

export function BlogPost({ post }: BlogPostProps) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      {/* Back link */}
      <Link
        href="/blog"
        className="mb-8 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Blog
      </Link>

      {/* Header */}
      <header className="mb-8">
        <Badge variant="secondary" className="mb-4">
          {post.category}
        </Badge>
        <h1 className="mb-4 text-3xl font-bold sm:text-4xl">{post.title}</h1>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            {new Date(post.date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {post.readTime}
          </span>
        </div>
      </header>

      {/* Image placeholder */}
      <div className="mb-8 aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-muted to-muted/50 p-6">
        <div className="flex h-full items-center justify-center text-5xl font-bold text-muted-foreground/30">
          📝
        </div>
      </div>

      {/* Content */}
      <div className="prose prose-neutral max-w-none dark:prose-invert prose-headings:font-bold prose-h2:mt-8 prose-h2:text-2xl prose-h3:text-lg prose-p:leading-relaxed prose-li:leading-relaxed prose-code:rounded prose-code:bg-muted prose-code:px-1 prose-code:py-0.5 prose-code:text-sm prose-pre:bg-muted prose-pre:overflow-x-auto prose-pre:rounded-lg prose-pre:p-4">
        {post.content.split("\n\n").map((block, i) => {
          if (block.startsWith("## ")) {
            return (
              <h2 key={i}>{block.replace("## ", "")}</h2>
            )
          }
          if (block.startsWith("### ")) {
            return (
              <h3 key={i}>{block.replace("### ", "")}</h3>
            )
          }
          if (block.startsWith("```")) {
            const lines = block.split("\n")
            const code = lines.slice(1, -1).join("\n")
            return (
              <pre key={i} className="rounded-lg bg-muted p-4 overflow-x-auto">
                <code className="text-sm">{code}</code>
              </pre>
            )
          }
          if (block.startsWith("- ")) {
            const items = block.split("\n").filter((l) => l.startsWith("- "))
            return (
              <ul key={i} className="list-disc pl-6 space-y-1">
                {items.map((item, j) => (
                  <li key={j}>{item.replace(/^- \*\*(.+?)\*\*/, "$1").replace("- ", "")}</li>
                ))}
              </ul>
            )
          }
          if (block.startsWith("1. ")) {
            const items = block.split("\n").filter((l) => /^\d+\./.test(l))
            return (
              <ol key={i} className="list-decimal pl-6 space-y-1">
                {items.map((item, j) => (
                  <li key={j}>{item.replace(/^\d+\.\s/, "")}</li>
                ))}
              </ol>
            )
          }
          return <p key={i}>{block}</p>
        })}
      </div>
    </article>
  )
}
