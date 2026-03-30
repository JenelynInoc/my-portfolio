import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { getAllCategories } from "@/lib/data"
import { cn } from "@/lib/utils"

interface CategoryFilterProps {
  activeCategory?: string
}

export function CategoryFilter({ activeCategory }: CategoryFilterProps) {
  const categories = getAllCategories()

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
      <div className="mb-2 text-sm text-muted-foreground">Filter by category:</div>
      <div className="flex flex-wrap gap-2">
        <Link href="/blog">
          <Badge
            variant={!activeCategory ? "default" : "outline"}
            className="cursor-pointer px-3 py-1 text-xs transition-colors"
          >
            All
          </Badge>
        </Link>
        {categories.map((cat) => (
          <Link key={cat} href={`/blog/category/${cat.toLowerCase()}`}>
            <Badge
              variant={
                activeCategory?.toLowerCase() === cat.toLowerCase()
                  ? "default"
                  : "outline"
              }
              className="cursor-pointer px-3 py-1 text-xs transition-colors"
            >
              {cat}
            </Badge>
          </Link>
        ))}
      </div>
    </div>
  )
}
