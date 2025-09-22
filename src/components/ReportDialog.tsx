"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "./ui/dialog"
import { Button } from "./ui/button"
import { Label } from "./ui/label"
import { Textarea } from "./ui/textarea"
import { ReportFormData } from "@/types/report"

interface ReportDialogProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: ReportFormData) => void
  targetId: string
  projectId: string
  title?: string
}

export function ReportDialog({
  isOpen,
  onClose,
  onSubmit,
  targetId,
  projectId,
  title = "Report Project"
}: ReportDialogProps) {
  const [reason, setReason] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async () => {
    if (!reason.trim()) return

    setIsSubmitting(true)
    try {
      await onSubmit({
        reason,
        targetId,
        projectId
      })
      onClose()
      setReason("")
    } catch (error) {
      console.error("Error submitting report:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            Please provide detailed information about why you want to report this project.
            Your report will be reviewed by our administrators.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="reason">Reason for Report</Label>
            <Textarea
              id="reason"
              placeholder="Please explain why you are reporting this project..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={5}
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!reason.trim() || isSubmitting}
          >
            Submit Report
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}