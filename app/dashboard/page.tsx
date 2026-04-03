import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, Users, FileText, Megaphone } from "lucide-react"

export default function Dashboard() {
  const stats = [
    {
      title: "Total Users",
      value: "2,547",
      description: "Active community members",
      icon: Users,
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "Announcements",
      value: "156",
      description: "Published announcements",
      icon: Megaphone,
      color: "from-purple-500 to-purple-600",
    },
    {
      title: "News Articles",
      value: "89",
      description: "Published articles",
      icon: FileText,
      color: "from-cyan-500 to-cyan-600",
    },
    {
      title: "Reports",
      value: "34",
      description: "Submitted reports",
      icon: BarChart3,
      color: "from-emerald-500 to-emerald-600",
    },
  ]

  return (
    <DashboardLayout title="Dashboard">
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-950 dark:to-slate-900 rounded-lg p-8 border border-blue-200 dark:border-blue-900">
          <h2 className="text-3xl font-bold text-blue-900 dark:text-blue-100 mb-2">Welcome back, Administrator!</h2>
          <p className="text-blue-700 dark:text-blue-300">Here's what's happening with your municipality portal today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.title} className="border-blue-200 dark:border-blue-900 shadow-md hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-blue-900 dark:text-blue-100">
                    {stat.title}
                  </CardTitle>
                  <div className={`bg-gradient-to-br ${stat.color} rounded-lg p-2`}>
                    <Icon className="h-4 w-4 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">{stat.value}</div>
                  <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">{stat.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Recent Activity */}
        <Card className="border-blue-200 dark:border-blue-900">
          <CardHeader>
            <CardTitle className="text-blue-900 dark:text-blue-100">Recent Activity</CardTitle>
            <CardDescription className="text-blue-600 dark:text-blue-400">Latest updates from your municipality</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-start gap-4 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-100 dark:border-blue-900/50">
                  <div className="w-2 h-2 mt-2 rounded-full bg-blue-500 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-blue-900 dark:text-blue-100">Activity #{i}</p>
                    <p className="text-sm text-blue-600 dark:text-blue-400">Sample activity description</p>
                  </div>
                  <p className="text-sm text-blue-500 dark:text-blue-400 flex-shrink-0">2 hours ago</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}