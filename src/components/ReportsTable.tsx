"use client"

import { useState } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Report, ReportFormData } from "@/types/report"
import Image from "next/image"
import Link from "next/link"
import { ReportDialog } from "@/components/ReportDialog"

interface ReportsTableProps {
  reports: Report[]
  isAdmin?: boolean
  onAccept?: (reportId: string) => void
  onReject?: (reportId: string) => void
}

export function ReportsTable({ reports, isAdmin, onAccept, onReject }: ReportsTableProps) {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [selectedReport, setSelectedReport] = useState<Report | null>(null)

  const handleReportClick = (report: Report) => {
    setSelectedReport(report)
    setDialogOpen(true)
  }

  const handleDialogClose = () => {
    setDialogOpen(false)
    setSelectedReport(null)
  }

  const handleSubmitReport = async (data: ReportFormData) => {
    // You can implement the report submission logic here
    console.log('Submitting report:', data)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            {isAdmin ? (
              <>
                <TableHead>Reporter</TableHead>
                <TableHead>Reported Target</TableHead>
              </>
            ) : (
              <>
                <TableHead>NGO/Project</TableHead>
                <TableHead>Description</TableHead>
              </>
            )}
            <TableHead>Date</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {reports.map((report) => (
            <TableRow key={report.id}>
              {isAdmin ? (
                <>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="relative w-8 h-8 rounded-full overflow-hidden">
                        <Image
                          src={report.reporter.avatar || "/placeholder.svg"}
                          alt={report.reporter.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <span className="font-medium">{report.reporter.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="relative w-8 h-8 rounded-full overflow-hidden">
                        <Image
                          src={report.target.avatar || "/placeholder.svg"}
                          alt={report.target.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <span className="font-medium">{report.target.name}</span>
                        <Badge variant="secondary" className="ml-2">
                          {report.target.type}
                        </Badge>
                      </div>
                    </div>
                  </TableCell>
                </>
              ) : (
                <>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="relative w-8 h-8 rounded-full overflow-hidden">
                        <Image
                          src={report.target.avatar || "/placeholder.svg"}
                          alt={report.target.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <span className="font-medium">{report.target.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <p className="max-w-[300px] truncate">
                      {report.projectDetails.description}
                    </p>
                  </TableCell>
                </>
              )}
              <TableCell>{formatDate(report.createdAt)}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                  >
                    <Link href={`/${isAdmin ? 'admin' : 'user'}/report/${report.id}`}>
                      View Details
                    </Link>
                  </Button>
                  {!isAdmin && (
                     <Button
                       variant="outline"
                       size="sm"
                       className="bg-red-50 text-red-600 border-red-200 hover:bg-red-100"
                       onClick={() => handleReportClick(report)}
                     >
                       Report
                     </Button>
                  )}
                  {isAdmin && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        className="bg-green-50 text-green-600 border-green-200 hover:bg-green-100"
                        onClick={() => onAccept?.(report.id)}
                      >
                        Accept
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="bg-red-50 text-red-600 border-red-200 hover:bg-red-100"
                        onClick={() => onReject?.(report.id)}
                      >
                        Reject
                      </Button>
                    </>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {selectedReport && (
        <ReportDialog
          isOpen={dialogOpen}
          onClose={handleDialogClose}
          onSubmit={handleSubmitReport}
          targetId={selectedReport.target.id}
          projectId={selectedReport.id}
          title={`Report ${selectedReport.target.name}`}
        />
      )}
    </div>
  )
}