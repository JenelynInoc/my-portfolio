import Link from "next/link"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { type BlogPost } from "@/lib/data"

interface BlogListProps {
  posts: BlogPost[]
  title?: string
  subtitle?: string
}

export function BlogList({ posts, title = "Blog", subtitle }: BlogListProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {title && (
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
          {subtitle && (
            <p className="mt-3 text-muted-foreground">{subtitle}</p>
          )}
        </div>
      )}

      {posts.length === 0 ? (
        <Card className="mx-auto max-w-lg border-border/50">
          <CardContent className="p-8 text-center">
            <p className="text-muted-foreground">
              No blog posts available yet. Check back soon!
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <Card className="group h-full overflow-hidden border-border/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                {/* Image placeholder */}
                <div className="aspect-video bg-gradient-to-br from-muted to-muted/50 p-6">
                  <div className="flex h-full items-center justify-center text-3xl font-bold text-muted-foreground/30">
                    📝
                  </div>
                </div>
                <CardContent className="p-5">
                  <div className="mb-2 flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">
                      {post.category}
                    </Badge>
                  </div>
                  <h3 className="mb-2 text-lg font-semibold transition-colors group-hover:text-primary">
                    {post.title}
                  </h3>
                  <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}
