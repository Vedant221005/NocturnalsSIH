"use client"

import { ReportsTable } from "@/components/ReportsTable"
import { useReportsStore } from "@/lib/stores/reports"

export default function AdminReportsPage() {
  const { reports, updateReportStatus } = useReportsStore()

  const handleAcceptReport = (reportId: string) => {
    updateReportStatus(reportId, "accepted")
  }

  const handleRejectReport = (reportId: string) => {
    updateReportStatus(reportId, "rejected")
  }

  return (
    <div className="min-h-screen w-full">
      {/* Header */}
      <div className="backdrop-blur-sm border-b border-blue-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                Reports Overview
              </h1>
              <p className="text-muted-foreground mt-1">
                Manage and review reported projects and users
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-blue-100 shadow-lg overflow-hidden">
          <ReportsTable
            reports={reports}
            isAdmin={true}
            onAccept={handleAcceptReport}
            onReject={handleRejectReport}
          />
        </div>
      </div>
    </div>
  )
}