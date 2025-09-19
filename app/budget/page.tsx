import { DashboardHeader } from "@/components/dashboard-header"
import { BudgetTracker } from "@/components/budget-tracker"

export default function BudgetPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Budget Tracker</h2>
          <p className="text-muted-foreground text-lg">Track your expenses and manage your monthly budgets</p>
        </div>

        <BudgetTracker />
      </main>
    </div>
  )
}
