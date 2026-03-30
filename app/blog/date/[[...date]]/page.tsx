import { getBlogPostsByDate, blogPosts } from "@/lib/data"
import { BlogList } from "@/components/features/blog/BlogList"
import { DateFilter } from "@/components/features/blog/DateFilter"

interface DatePageProps {
  params: Promise<{ date?: string[] }>
}

export async function generateMetadata({ params }: DatePageProps) {
  const { date } = await params
  if (!date || date.length === 0) {
    return {
      title: "All Posts by Date — Jenelyn Inoc",
      description: "Browse all blog posts organized by date.",
    }
  }
  const label = date.join("/")
  return {
    title: `Posts from ${label} — Jenelyn Inoc`,
    description: `Blog posts published in ${label}.`,
  }
}

export default async function DatePage({ params }: DatePageProps) {
  const { date } = await params

  // Optional catch-all: date can be undefined (root), [year], or [year, month]
  const year = date?.[0]
  const month = date?.[1]

  const posts = year ? getBlogPostsByDate(year, month) : blogPosts

  // Build title
  let title = "All Posts"
  let subtitle = `Showing all ${posts.length} post${posts.length !== 1 ? "s" : ""}`
  if (year && month) {
    const monthName = new Date(`${year}-${month}-01`).toLocaleString("en-US", {
      month: "long",
    })
    title = `Posts from ${monthName} ${year}`
    subtitle = `${posts.length} post${posts.length !== 1 ? "s" : ""} from ${monthName} ${year}`
  } else if (year) {
    title = `Posts from ${year}`
    subtitle = `${posts.length} post${posts.length !== 1 ? "s" : ""} from ${year}`
  }

  return (
    <main>
      <DateFilter activeYear={year} activeMonth={month} />
      <BlogList posts={posts} title={title} subtitle={subtitle} />
    </main>
  )
}
