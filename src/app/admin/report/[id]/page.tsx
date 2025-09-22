"use client"

import { useEffect } from "react"
import dynamic from "next/dynamic"
import { ReportsStore } from "@/lib/stores/reports"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { TreePine, Users, MapPin } from "lucide-react"
import { useRouter } from "next/navigation"
import { useReportsStore } from "@/lib/stores/reports"

// Dynamically import Recharts components with SSR disabled
const ResponsiveContainer = dynamic(
  () => import("recharts").then((mod) => mod.ResponsiveContainer),
  { ssr: false }
)
const PieChart = dynamic(
  () => import("recharts").then((mod) => mod.PieChart),
  { ssr: false }
)
const Pie = dynamic(() => import("recharts").then((mod) => mod.Pie), {
  ssr: false,
})
const Cell = dynamic(() => import("recharts").then((mod) => mod.Cell), {
  ssr: false,
})
const Tooltip = dynamic(() => import("recharts").then((mod) => mod.Tooltip), {
  ssr: false,
})

// Define the necessary types
interface AdminAction {
  adminId: string
  action: string | null
  timestamp: string
}

interface AdminStats {
  accepted: number
  rejected: number
  pending: number
}

interface Report {
  id: string
  reporter: {
    id: string
    name: string
    avatar: string
  }
  target: {
    id: string
    name: string
    type: string
    avatar: string
  }
  projectDetails: {
    title: string
    description: string
    location: string
    treesPlanted: number
    credits: number
  }
  reason: string
  status: string
  adminActions: AdminAction[]
  createdAt: string
}

// Recharts-based PieChartDonut component
const PieChartDonut = ({
  data,
}: {
  data: { name: string; value: number; color: string }[]
}) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={80}
          fill="#8884d8"
          paddingAngle={5}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  )
}

export default function AdminReportDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const router = useRouter()
  const getReportById = useReportsStore((state: ReportsStore) => state.getReportById)
  const report = getReportById(params.id)

  useEffect(() => {
    if (!report) {
      router.push('/admin/report')
    }
  }, [report, router])

  if (!report) return null

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
    })
  }

  // Calculate admin action statistics
  const adminStats: AdminStats = {
    accepted: report.adminActions.filter((action: AdminAction) => action.action === "accept").length,
    rejected: report.adminActions.filter((action: AdminAction) => action.action === "reject").length,
    pending: report.adminActions.filter((action: AdminAction) => action.action === null).length,
  }

  const chartData = [
    { name: "Accepted", value: adminStats.accepted, color: "#22c55e" },
    { name: "Rejected", value: adminStats.rejected, color: "#ef4444" },
    { name: "Pending", value: adminStats.pending, color: "#f59e0b" },
  ]

  return (
    <div className="min-h-screen w-full">
      {/* Header */}
      <div className="backdrop-blur-sm border-b border-blue-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            Report Details
          </h1>
          <p className="text-muted-foreground mt-1">
            Review detailed information about the report
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column: Chart Section */}
          <div className="lg:order-1">
            <Card>
              <CardHeader>
                <CardTitle>Admin Review Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] flex items-center justify-center">
                  <PieChartDonut data={chartData} />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Project and Report Details */}
          <div className="space-y-6 lg:order-2">
            {/* Project Details */}
            <Card>
              <CardHeader>
                <CardTitle>Project Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden">
                    <Image
                      src={report.target.avatar || "/placeholder.svg"}
                      alt={report.target.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">
                      {report.projectDetails.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{report.target.type}</Badge>
                      <span className="text-gray-600">
                        by {report.target.name}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2">
                      <TreePine className="h-5 w-5 text-green-600" />
                      <span className="text-sm font-medium text-green-700">
                        Trees Planted
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-green-800">
                      {report.projectDetails.treesPlanted.toLocaleString()}
                    </p>
                  </div>
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-orange-600" />
                      <span className="text-sm font-medium text-orange-700">
                        Credits
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-orange-800">
                      {report.projectDetails.credits.toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-blue-500" />
                    <span className="text-gray-700">
                      {report.projectDetails.location}
                    </span>
                  </div>
                  <p className="text-gray-600">
                    {report.projectDetails.description}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Report Description */}
            <Card>
              <CardHeader>
                <CardTitle>Report Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden">
                    <Image
                      src={report.reporter.avatar || "/placeholder.svg"}
                      alt={report.reporter.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-medium">{report.reporter.name}</p>
                    <p className="text-sm text-gray-600">
                      Reported on {formatDate(report.createdAt)}
                    </p>
                  </div>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h4 className="font-semibold mb-2">Reason for Report</h4>
                  <p className="text-gray-700 whitespace-pre-wrap">
                    {report.reason}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}