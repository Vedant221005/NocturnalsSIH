"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ReportDialog } from "@/components/ReportDialog"
import { Report, ReportFormData } from "@/types/report"
import Image from "next/image"
import { TreePine, Users, MapPin } from "lucide-react"

// Mock data for demonstration
const MOCK_PROJECT: Report = {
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
    description: "Large scale reforestation project in the Amazon rainforest. Our mission is to restore degraded areas of the Amazon rainforest through sustainable reforestation practices. We work closely with local communities to ensure long-term success and environmental impact.",
    location: "Amazon, Brazil",
    treesPlanted: 5000,
    credits: 25000,
  },
  reason: "",
  status: "pending",
  adminActions: [],
  createdAt: "2024-01-15T10:30:00Z",
}

export default function UserReportDetailPage({ params }: { params: { id: string } }) {
  const [project] = useState<Report>(MOCK_PROJECT)
  const [isReportDialogOpen, setIsReportDialogOpen] = useState(false)

  const handleSubmitReport = async (data: ReportFormData) => {
    // Here you would typically make an API call to submit the report
    console.log("Submitting report:", data)
    setIsReportDialogOpen(false)
  }

  return (
    <div className="min-h-screen w-full">
      {/* Header */}
      <div className="backdrop-blur-sm border-b border-blue-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                Project Details
              </h1>
              <p className="text-muted-foreground mt-1">
                View detailed project information
              </p>
            </div>
            {/* The Report Project button has been removed from here */}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Project Overview */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Project Overview</CardTitle>
                <Badge variant="secondary">{project.target.type}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-lg overflow-hidden">
                  <Image
                    src={project.target.avatar || "/placeholder.svg"}
                    alt={project.target.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{project.projectDetails.title}</h3>
                  <span className="text-gray-600">by {project.target.name}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2">
                    <TreePine className="h-5 w-5 text-green-600" />
                    <span className="text-sm font-medium text-green-700">Trees Planted</span>
                  </div>
                  <p className="text-2xl font-bold text-green-800">
                    {project.projectDetails.treesPlanted.toLocaleString()}
                  </p>
                </div>

                <div className="bg-orange-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-orange-600" />
                    <span className="text-sm font-medium text-orange-700">Credits</span>
                  </div>
                  <p className="text-2xl font-bold text-orange-800">
                    {project.projectDetails.credits.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-blue-500" />
                  <span className="text-gray-700">{project.projectDetails.location}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Project Description */}
          <Card>
            <CardHeader>
              <CardTitle>About the Project</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 whitespace-pre-wrap">
                {project.projectDetails.description}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Report Dialog */}
      <ReportDialog
        isOpen={isReportDialogOpen}
        onClose={() => setIsReportDialogOpen(false)}
        onSubmit={handleSubmitReport}
        targetId={project.target.id}
        projectId={project.id}
      />
    </div>
  )
}