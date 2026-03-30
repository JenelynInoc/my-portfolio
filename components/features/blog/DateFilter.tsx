import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { getAllBlogDates } from "@/lib/data"
import { cn } from "@/lib/utils"

interface DateFilterProps {
  activeYear?: string
  activeMonth?: string
}

const monthNames: Record<string, string> = {
  "01": "January",
  "02": "February",
  "03": "March",
  "04": "April",
  "05": "May",
  "06": "June",
  "07": "July",
  "08": "August",
  "09": "September",
  "10": "October",
  "11": "November",
  "12": "December",
}

export function DateFilter({ activeYear, activeMonth }: DateFilterProps) {
  const dates = getAllBlogDates()

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
      <div className="mb-2 text-sm text-muted-foreground">Filter by date:</div>
      <div className="flex flex-wrap gap-2">
        <Link href="/blog/date">
          <Badge
            variant={!activeYear ? "default" : "outline"}
            className="cursor-pointer px-3 py-1 text-xs transition-colors"
          >
            All Dates
          </Badge>
        </Link>
        {dates.map(({ year, months }) => (
          <div key={year} className="flex flex-wrap gap-1.5">
            <Link href={`/blog/date/${year}`}>
              <Badge
                variant={
                  activeYear === year && !activeMonth ? "default" : "outline"
                }
                className="cursor-pointer px-3 py-1 text-xs transition-colors"
              >
                {year}
              </Badge>
            </Link>
            {activeYear === year &&
              months.map((month) => (
                <Link key={month} href={`/blog/date/${year}/${month}`}>
                  <Badge
                    variant={activeMonth === month ? "default" : "secondary"}
                    className="cursor-pointer px-3 py-1 text-xs transition-colors"
                  >
                    {monthNames[month] || month}
                  </Badge>
                </Link>
              ))}
          </div>
        ))}
      </div>
    </div>
  )
}
