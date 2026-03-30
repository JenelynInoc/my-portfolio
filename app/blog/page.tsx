import { blogPosts } from "@/lib/data"
import { BlogList } from "@/components/features/blog/BlogList"
import { CategoryFilter } from "@/components/features/blog/CategoryFilter"
import { DateFilter } from "@/components/features/blog/DateFilter"

export const metadata = {
  title: "Blog — Jenelyn Inoc",
  description:
    "Articles, tutorials, and insights on web development, design, and technology.",
}

export default function BlogPage() {
  return (
    <main>
      <CategoryFilter />
      <DateFilter />
      <BlogList
        posts={blogPosts}
        title="Blog"
        subtitle="Welcome to the blog section! Stay tuned for updates, articles, and insights."
      />
    </main>
  )
}
