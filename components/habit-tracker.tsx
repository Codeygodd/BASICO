"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { useHabits } from "@/hooks/use-habits"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Target, TrendingUp, Calendar, Check } from "lucide-react"

export function HabitTracker() {
  const { habits, getTodaysEntry, addEntry, updateEntry, getHabitStats, getHabitProgress } = useHabits()
  const [selectedHabit, setSelectedHabit] = useState<string | null>(null)
  const [entryValue, setEntryValue] = useState("")

  const stats = getHabitStats()
  const today = new Date().toISOString().split("T")[0]

  const handleLogHabit = (habitId: string, value: number) => {
    const existingEntry = getTodaysEntry(habitId)

    if (existingEntry) {
      updateEntry(existingEntry.id, { value })
    } else {
      addEntry({
        habitId,
        date: today,
        value,
      })
    }
  }

  const quickLog = (habitId: string, increment: number) => {
    const existingEntry = getTodaysEntry(habitId)
    const currentValue = existingEntry?.value || 0
    const newValue = Math.max(0, currentValue + increment)
    handleLogHabit(habitId, newValue)
  }

  const createHabitValueHandler = useCallback((habitId: string) => {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = Number.parseInt(e.target.value) || 0
      handleLogHabit(habitId, Math.max(0, value))
    }
  }, [])

  return (
    <div className="space-y-6">
      {/* Habit Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Habits</p>
                <p className="text-2xl font-bold text-foreground">{stats.totalHabits}</p>
              </div>
              <Target className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Completed Today</p>
                <p className="text-2xl font-bold text-foreground">{stats.completedToday}</p>
              </div>
              <Check className="h-8 w-8 text-chart-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Completion Rate</p>
                <p className="text-2xl font-bold text-foreground">{stats.completionRate.toFixed(0)}%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-chart-3" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Best Streak</p>
                <p className="text-2xl font-bold text-foreground">{stats.maxStreak}</p>
              </div>
              <Calendar className="h-8 w-8 text-chart-4" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Today's Habits */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Today's Habits</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {habits.map((habit) => {
            const todaysEntry = getTodaysEntry(habit.id)
            const currentValue = todaysEntry?.value || 0
            const percentage = Math.min((currentValue / habit.target) * 100, 100)
            const isCompleted = currentValue >= habit.target

            return (
              <Card key={habit.id} className={isCompleted ? "border-chart-2/50 bg-chart-2/5" : ""}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">{habit.icon}</span>
                      <CardTitle className="text-base">{habit.name}</CardTitle>
                    </div>
                    <Badge variant={isCompleted ? "default" : "secondary"} className="bg-chart-2 text-white">
                      {percentage.toFixed(0)}%
                    </Badge>
                  </div>
                  {habit.description && <CardDescription className="text-sm">{habit.description}</CardDescription>}
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">
                        {currentValue} / {habit.target} {habit.unit}
                      </span>
                    </div>
                    <Progress value={percentage} className="h-2" />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => quickLog(habit.id, -1)}
                      disabled={currentValue <= 0}
                    >
                      -
                    </Button>
                    <Input
                      type="number"
                      value={currentValue}
                      onChange={createHabitValueHandler(habit.id)}
                      className="text-center"
                      min="0"
                    />
                    <Button variant="outline" size="sm" onClick={() => quickLog(habit.id, 1)}>
                      +
                    </Button>
                  </div>

                  {isCompleted && (
                    <div className="text-center text-sm text-chart-2 font-medium">🎉 Goal completed!</div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Weekly Progress */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Weekly Progress</h3>
        <div className="grid gap-4">
          {habits.map((habit) => {
            const progress = getHabitProgress(habit.id, 7)
            const completedDays = progress.filter((day) => day.completed).length

            return (
              <Card key={habit.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">{habit.icon}</span>
                      <CardTitle className="text-base">{habit.name}</CardTitle>
                    </div>
                    <Badge variant="outline">{completedDays}/7 days</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-7 gap-2">
                    {progress.map((day, index) => (
                      <div key={day.date} className="text-center">
                        <div className="text-xs text-muted-foreground mb-1">
                          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index]}
                        </div>
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                            day.completed
                              ? "bg-chart-2 text-white"
                              : day.value > 0
                                ? "bg-chart-3 text-white"
                                : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {day.completed ? "✓" : day.value > 0 ? Math.round(day.percentage) : ""}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
