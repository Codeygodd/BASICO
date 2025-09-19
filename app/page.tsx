import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardGrid, DashboardCard } from "@/components/dashboard-grid"
import { DashboardAnalytics } from "@/components/dashboard-analytics"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Welcome to BASICO</h2>
          <p className="text-muted-foreground text-lg">Manage your daily life essentials in one place</p>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-semibold text-foreground mb-4">Your Analytics</h3>
          <DashboardAnalytics />
        </div>

        {/* Main Dashboard Widgets */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-foreground mb-4">Quick Access</h3>
          <DashboardGrid>
            <DashboardCard
              title="Task Manager"
              description="Manage your daily tasks and reminders"
              className="md:col-span-1 lg:col-span-2"
            >
              <div className="space-y-3 mb-4">
                <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                  <div className="h-2 w-2 bg-primary rounded-full"></div>
                  <span className="text-sm">Complete project proposal</span>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                  <div className="h-2 w-2 bg-chart-2 rounded-full"></div>
                  <span className="text-sm">Buy groceries</span>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                  <div className="h-2 w-2 bg-chart-3 rounded-full"></div>
                  <span className="text-sm">Call dentist</span>
                </div>
              </div>
              <Link href="/tasks">
                <Button variant="outline" className="w-full bg-transparent">
                  View All Tasks
                </Button>
              </Link>
            </DashboardCard>

            <DashboardCard title="Budget Tracker" description="Track your monthly expenses">
              <div className="space-y-4 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Monthly Budget</span>
                  <span className="text-sm font-medium">$1,480</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: "49%" }}></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Spent: $725</span>
                  <span className="text-sm text-chart-2">Remaining: $755</span>
                </div>
              </div>
              <Link href="/budget">
                <Button variant="outline" className="w-full bg-transparent">
                  Manage Budget
                </Button>
              </Link>
            </DashboardCard>

            <DashboardCard title="Currency Converter" description="Convert between currencies">
              <div className="space-y-3 mb-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">$100</div>
                  <div className="text-sm text-muted-foreground">USD</div>
                </div>
                <div className="text-center text-muted-foreground">↓</div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">€92.15</div>
                  <div className="text-sm text-muted-foreground">EUR</div>
                </div>
              </div>
              <Link href="/tools">
                <Button variant="outline" className="w-full bg-transparent">
                  Open Converter
                </Button>
              </Link>
            </DashboardCard>

            <DashboardCard title="Internet Speed" description="Test your connection speed">
              <div className="text-center space-y-4 mb-4">
                <div className="text-3xl font-bold text-primary">85.2</div>
                <div className="text-sm text-muted-foreground">Mbps Download</div>
                <div className="text-xs text-muted-foreground">Last tested: 2 hours ago</div>
              </div>
              <Link href="/tools">
                <Button variant="outline" className="w-full bg-transparent">
                  Test Speed
                </Button>
              </Link>
            </DashboardCard>
          </DashboardGrid>
        </div>
      </main>
    </div>
  )
}
