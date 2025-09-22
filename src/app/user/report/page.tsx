"use client"

import { useState } from "react"
import { ReportsTable } from "@/components/ReportsTable"
import { ReportDialog } from "@/components/ReportDialog"
import { Report, ReportFormData } from "@/types/report"

// Mock data for demonstration
const MOCK_REPORTS: Report[] = [
  {
    id: "1",
    reporter: {
      id: "user1",
      name: "John Smith",
      avatar: "/avatars/john.jpg",
    },
    target: {
      id: "ngo1",
      name: "Green Earth NGO",
      type: "NGO",
      avatar: "/avatars/green-earth.jpg",
    },
    projectDetails: {
      title: "Amazon Reforestation",
      description: "Large scale reforestation project in the Amazon rainforest",
      location: "Amazon, Brazil",
      treesPlanted: 5000,
      credits: 25000,
    },
    reason: "Suspicious activity reported in the project area",
    status: "pending",
    adminActions: [],
    createdAt: "2024-01-15T10:30:00Z",
  },
]

export default function UserReportsPage() {
  const [reports] = useState<Report[]>(MOCK_REPORTS)
  const [isReportDialogOpen, setIsReportDialogOpen] = useState(false)

  const handleSubmitReport = async (data: ReportFormData) => {
    // Here you would typically make an API call to submit the report
    console.log("Submitting report:", data)
  }

  return (
    <div className="min-h-screen w-full">
      {/* Header */}
      <div className="backdrop-blur-sm border-b border-blue-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                Projects Overview
              </h1>
              <p className="text-muted-foreground mt-1">
                View and report projects
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-blue-100 shadow-lg overflow-hidden">
          <ReportsTable reports={reports} />
        </div>
      </div>
    </div>
  )
}