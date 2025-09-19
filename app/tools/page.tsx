import { DashboardHeader } from "@/components/dashboard-header"
import { SpeedTest } from "@/components/speed-test"
import { CurrencyConverter } from "@/components/currency-converter"
import { DashboardGrid, DashboardCard } from "@/components/dashboard-grid"

export default function ToolsPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Tools & Utilities</h2>
          <p className="text-muted-foreground text-lg">Essential tools for managing your digital life</p>
        </div>

        <div className="space-y-12">
          {/* Currency Converter Section */}
          <section>
            <h3 className="text-xl font-semibold text-foreground mb-4">Currency Converter</h3>
            <CurrencyConverter />
          </section>

          {/* Wi-Fi Speed Test Section */}
          <section>
            <h3 className="text-xl font-semibold text-foreground mb-4">Internet Speed Test</h3>
            <SpeedTest />
          </section>

          {/* Other Tools Preview */}
          <section>
            <h3 className="text-xl font-semibold text-foreground mb-4">More Tools</h3>
            <DashboardGrid>
              <DashboardCard title="Budget Tracker" description="Track your expenses and budgets">
                <div className="text-center space-y-2">
                  <div className="text-lg font-semibold text-foreground">Coming Soon</div>
                  <div className="text-sm text-muted-foreground">Expense tracking and budgeting</div>
                </div>
              </DashboardCard>

              <DashboardCard title="Habit Tracker" description="Build and maintain healthy habits">
                <div className="text-center space-y-2">
                  <div className="text-lg font-semibold text-foreground">Coming Soon</div>
                  <div className="text-sm text-muted-foreground">Track daily habits and goals</div>
                </div>
              </DashboardCard>
            </DashboardGrid>
          </section>
        </div>
      </main>
    </div>
  )
}
