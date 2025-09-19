import { DashboardHeader } from "@/components/dashboard-header"
import { DailyNotes } from "@/components/daily-notes"
import { HabitTracker } from "@/components/habit-tracker"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ExtrasPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Additional Features</h2>
          <p className="text-muted-foreground text-lg">Extra tools to enhance your daily productivity and well-being</p>
        </div>

        <Tabs defaultValue="notes" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="notes">Daily Notes</TabsTrigger>
            <TabsTrigger value="habits">Habit Tracker</TabsTrigger>
          </TabsList>

          <TabsContent value="notes" className="space-y-6">
            <DailyNotes />
          </TabsContent>

          <TabsContent value="habits" className="space-y-6">
            <HabitTracker />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
