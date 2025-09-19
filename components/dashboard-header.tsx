import { ThemeToggle } from "@/components/theme-toggle"
import Link from "next/link"

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center space-x-2">
          <Link href="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">B</span>
            </div>
            <h1 className="text-xl font-bold text-foreground">BASICO</h1>
          </Link>
        </div>

        <div className="flex items-center space-x-4">
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/tasks"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Tasks
            </Link>
            <Link
              href="/budget"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Budget
            </Link>
            <Link
              href="/tools"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Tools
            </Link>
            <Link
              href="/extras"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Extras
            </Link>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
