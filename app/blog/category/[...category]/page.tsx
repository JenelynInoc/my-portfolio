import { getBlogPostsByCategory, getAllCategories } from "@/lib/data"
import { BlogList } from "@/components/features/blog/BlogList"
import { CategoryFilter } from "@/components/features/blog/CategoryFilter"

interface CategoryPageProps {
  params: Promise<{ category: string[] }>
}

export async function generateStaticParams() {
  const categories = getAllCategories()
  return categories.map((cat) => ({ category: [cat.toLowerCase()] }))
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { category } = await params
  const categoryName = category.join(" / ")
  return {
    title: `${categoryName.charAt(0).toUpperCase() + categoryName.slice(1)} Posts — Jenelyn Inoc`,
    description: `Blog posts in the ${categoryName} category.`,
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params

  // Use the first segment as the primary category filter
  const primaryCategory = category[0]
  const posts = getBlogPostsByCategory(primaryCategory)

  // If there are sub-segments, display them as breadcrumb context
  const breadcrumb = category
    .map((seg) => seg.charAt(0).toUpperCase() + seg.slice(1))
    .join(" → ")

  return (
    <main>
      <CategoryFilter activeCategory={primaryCategory} />
      <BlogList
        posts={posts}
        title={`Category: ${breadcrumb}`}
        subtitle={`Showing ${posts.length} post${posts.length !== 1 ? "s" : ""} in ${breadcrumb}`}
      />
    </main>
  )
}
