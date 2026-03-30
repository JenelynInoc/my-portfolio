import { personalInfo } from "@/lib/data"
import { Badge } from "@/components/ui/badge"

export function AboutHero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
      {/* Cover photo */}
      <div className="relative h-48 overflow-hidden rounded-2xl bg-gradient-to-r from-slate-200 via-blue-100 to-slate-200 dark:from-slate-800 dark:via-blue-900/30 dark:to-slate-800 sm:h-64">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLDAsMCwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50" />
      </div>

      {/* Profile overlay */}
      <div className="-mt-16 ml-6 flex items-end gap-4 sm:ml-10">
        <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-background bg-gradient-to-br from-primary/20 to-primary/5 text-4xl shadow-lg sm:h-32 sm:w-32">
          👩‍💻
        </div>
        <div className="mb-2">
          <h1 className="text-xl font-bold sm:text-2xl">{personalInfo.name}</h1>
          <p className="text-sm text-muted-foreground">{personalInfo.role}</p>
        </div>
      </div>
    </section>
  )
}
