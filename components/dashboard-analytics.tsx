"use client"

import { useDashboardAnalytics } from "@/hooks/use-dashboard-analytics"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  CheckSquare,
  PiggyBank,
  Calculator,
  TrendingUp,
  TrendingDown,
  Minus,
  Target,
  Activity,
  DollarSign,
} from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"

export function DashboardAnalytics() {
  const analytics = useDashboardAnalytics()

  if (!analytics) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <div className="animate-pulse">
                <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                <div className="h-8 bg-muted rounded w-1/2"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-chart-2" />
      case "down":
        return <TrendingDown className="h-4 w-4 text-destructive" />
      default:
        return <Minus className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up":
        return "text-chart-2"
      case "down":
        return "text-destructive"
      default:
        return "text-muted-foreground"
    }
  }

  // Prepare chart data
  const weeklyData = analytics.productivity.weeklyTaskCompletion.map((completion, index) => ({
    day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index],
    completion: Math.round(completion),
    spending: Math.round(analytics.productivity.weeklySpending[index]),
  }))

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Tasks Completed</p>
                <p className="text-2xl font-bold text-foreground">
                  {analytics.tasks.completed}/{analytics.tasks.total}
                </p>
                <div className="flex items-center space-x-1 mt-1">
                  <span className="text-sm text-muted-foreground">
                    {analytics.tasks.completionRate.toFixed(0)}% completion rate
                  </span>
                </div>
              </div>
              <CheckSquare className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Budget Status</p>
                <p className="text-2xl font-bold text-foreground">${analytics.budget.totalSpent.toFixed(0)}</p>
                <div className="flex items-center space-x-1 mt-1">
                  <span className="text-sm text-muted-foreground">of ${analytics.budget.totalBudget} budget</span>
                </div>
              </div>
              <PiggyBank className="h-8 w-8 text-chart-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Currency Conversions</p>
                <p className="text-2xl font-bold text-foreground">{analytics.currency.conversionsThisWeek}</p>
                <div className="flex items-center space-x-1 mt-1">
                  <span className="text-sm text-muted-foreground">{analytics.currency.conversionsToday} today</span>
                </div>
              </div>
              <Calculator className="h-8 w-8 text-chart-3" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Productivity Score</p>
                <div className="flex items-center space-x-2">
                  <p className="text-2xl font-bold text-foreground">{analytics.productivity.score}</p>
                  {getTrendIcon(analytics.productivity.trend)}
                </div>
                <div className="flex items-center space-x-1 mt-1">
                  <span className={`text-sm ${getTrendColor(analytics.productivity.trend)}`}>
                    {analytics.productivity.trend === "up"
                      ? "Improving"
                      : analytics.productivity.trend === "down"
                        ? "Declining"
                        : "Stable"}
                  </span>
                </div>
              </div>
              <Activity className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analytics */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Task Completion Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5" />
              <span>Weekly Task Completion</span>
            </CardTitle>
            <CardDescription>Your task completion rate over the past week</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="day" className="text-muted-foreground" fontSize={12} />
                <YAxis className="text-muted-foreground" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="completion"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Spending Pattern */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <DollarSign className="h-5 w-5" />
              <span>Weekly Spending Pattern</span>
            </CardTitle>
            <CardDescription>Your daily spending over the past week</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="day" className="text-muted-foreground" fontSize={12} />
                <YAxis className="text-muted-foreground" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                  formatter={(value) => [`$${value}`, "Spending"]}
                />
                <Bar dataKey="spending" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Insights Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Task Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Completion Rate</span>
              <Badge variant="secondary">{analytics.tasks.completionRate.toFixed(0)}%</Badge>
            </div>
            <Progress value={analytics.tasks.completionRate} className="h-2" />
            {analytics.tasks.overdue > 0 && (
              <div className="text-sm text-destructive">
                {analytics.tasks.overdue} overdue task{analytics.tasks.overdue > 1 ? "s" : ""}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Budget Health</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Budget Used</span>
              <Badge variant={analytics.budget.percentageUsed > 90 ? "destructive" : "secondary"}>
                {analytics.budget.percentageUsed.toFixed(0)}%
              </Badge>
            </div>
            <Progress value={Math.min(analytics.budget.percentageUsed, 100)} className="h-2" />
            {analytics.budget.categoriesOverBudget > 0 && (
              <div className="text-sm text-destructive">
                {analytics.budget.categoriesOverBudget} categor{analytics.budget.categoriesOverBudget > 1 ? "ies" : "y"}{" "}
                over budget
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Currency Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Most Used Pair</span>
              <Badge variant="outline">{analytics.currency.mostUsedPair}</Badge>
            </div>
            <div className="text-sm text-muted-foreground">
              {analytics.currency.conversionsThisWeek} conversions this week
            </div>
            {analytics.currency.conversionsToday > 0 && (
              <div className="text-sm text-primary">
                {analytics.currency.conversionsToday} conversion{analytics.currency.conversionsToday > 1 ? "s" : ""}{" "}
                today
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
