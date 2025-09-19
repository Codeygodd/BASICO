import { DashboardHeader } from "@/components/dashboard-header"
import { TaskManager } from "@/components/task-manager"

export default function TasksPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Task Manager</h2>
          <p className="text-muted-foreground text-lg">Organize and track your daily tasks efficiently</p>
        </div>

        <TaskManager />
      </main>
    </div>
  )
}
