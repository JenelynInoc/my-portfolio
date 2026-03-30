import { notFound } from "next/navigation"
import { getBlogPostBySlug, blogPosts } from "@/lib/data"
import { BlogPost } from "@/components/features/blog/BlogPost"

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)
  if (!post) return { title: "Post Not Found" }
  return {
    title: `${post.title} — Jenelyn Inoc`,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)

  if (!post) {
    notFound()
  }

  return (
    <main>
      <BlogPost post={post} />
    </main>
  )
}
