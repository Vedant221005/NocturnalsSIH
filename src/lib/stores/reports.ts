"use client"

import { create } from "zustand"
import { Report } from "@/types/report"

// Mock data
export const MOCK_REPORTS: Report[] = [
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
    reason: "Suspicious activity reported in the project area. There have been inconsistencies in the reported number of trees planted versus satellite imagery of the area. Local communities have also raised concerns about the project's implementation methods.",
    status: "pending",
    adminActions: [
      { adminId: "admin1", action: "accept", timestamp: "2024-01-15T10:30:00Z" },
      { adminId: "admin2", action: "accept", timestamp: "2024-01-15T11:30:00Z" },
      { adminId: "admin3", action: "reject", timestamp: "2024-01-15T12:30:00Z" },
      { adminId: "admin4", action: null, timestamp: "" },
      { adminId: "admin5", action: null, timestamp: "" },
    ],
    createdAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "2",
    reporter: {
      id: "user2",
      name: "Sarah Johnson",
      avatar: "/avatars/sarah.jpg",
    },
    target: {
      id: "project1",
      name: "Urban Forest Initiative",
      type: "Project",
      avatar: "/avatars/urban-forest.jpg",
    },
    projectDetails: {
      title: "Urban Forest Initiative",
      description: "City-wide tree planting project",
      location: "New York, USA",
      treesPlanted: 1000,
      credits: 5000,
    },
    reason: "Project timeline inconsistencies and concerns about the sustainability of the urban planting locations. Several proposed sites appear to be unsuitable for long-term tree growth.",
    status: "pending",
    adminActions: [
      { adminId: "admin1", action: "accept", timestamp: "2024-01-14T15:45:00Z" },
      { adminId: "admin2", action: null, timestamp: "" },
      { adminId: "admin3", action: null, timestamp: "" },
      { adminId: "admin4", action: null, timestamp: "" },
      { adminId: "admin5", action: null, timestamp: "" },
    ],
    createdAt: "2024-01-14T15:45:00Z",
  },
]

export interface ReportsStore {
  reports: Report[]
  setReports: (reports: Report[]) => void
  getReportById: (id: string) => Report | undefined
  updateReportStatus: (id: string, status: "accepted" | "rejected" | "pending") => void
}

export const useReportsStore = create<ReportsStore>((set, get) => ({
  reports: MOCK_REPORTS,
  setReports: (reports) => set({ reports }),
  getReportById: (id) => get().reports.find((r) => r.id === id),
  updateReportStatus: (id, status) =>
    set((state) => ({
      reports: state.reports.map((report) =>
        report.id === id ? { ...report, status } : report
      ),
    })),
}))