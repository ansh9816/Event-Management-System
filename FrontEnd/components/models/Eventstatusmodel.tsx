"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Loader2, CheckCircle, AlertTriangle, XCircle, Clock } from "lucide-react"

interface EventStatusModalProps {
  isOpen: boolean
  onClose: () => void
  event: any
  onUpdate: (eventId: string, status: string, reason?: string) => Promise<void>
}

export function EventStatusModal({ isOpen, onClose, event, onUpdate }: EventStatusModalProps) {
  const [selectedStatus, setSelectedStatus] = useState(event?.eventStatus || "upcoming")
  const [reason, setReason] = useState(event?.delayReason || "")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async () => {
    if (!event) return

    setIsLoading(true)
    try {
      await onUpdate(
        event._id,
        selectedStatus,
        selectedStatus === "delayed" || selectedStatus === "cancelled" ? reason : undefined,
      )
    } catch (error) {
      console.error("Error updating event status:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const statusOptions = [
    {
      value: "upcoming",
      label: "Upcoming",
      description: "Event is scheduled and on track",
      icon: <Clock className="w-5 h-5 text-blue-600" />,
      color: "text-blue-600",
    },
    {
      value: "delayed",
      label: "Delayed",
      description: "Event is postponed or facing delays",
      icon: <AlertTriangle className="w-5 h-5 text-yellow-600" />,
      color: "text-yellow-600",
    },
    {
      value: "completed",
      label: "Completed",
      description: "Event has been successfully completed",
      icon: <CheckCircle className="w-5 h-5 text-green-600" />,
      color: "text-green-600",
    },
    {
      value: "cancelled",
      label: "Cancelled",
      description: "Event has been cancelled",
      icon: <XCircle className="w-5 h-5 text-red-600" />,
      color: "text-red-600",
    },
  ]

  if (!event) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Update Event Status</DialogTitle>
          <DialogDescription>
            Update the status of "{event.Event_title}" and provide reason if needed.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-3">
            <Label className="text-base font-medium">Event Status</Label>
            <RadioGroup value={selectedStatus} onValueChange={setSelectedStatus}>
              {statusOptions.map((option) => (
                <div key={option.value} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50">
                  <RadioGroupItem value={option.value} id={option.value} />
                  <div className="flex items-center space-x-3 flex-1">
                    {option.icon}
                    <div>
                      <Label htmlFor={option.value} className={`font-medium ${option.color} cursor-pointer`}>
                        {option.label}
                      </Label>
                      <p className="text-sm text-gray-500">{option.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </RadioGroup>
          </div>

          {(selectedStatus === "delayed" || selectedStatus === "cancelled") && (
            <div className="space-y-2">
              <Label htmlFor="reason">Reason for {selectedStatus === "delayed" ? "Delay" : "Cancellation"} *</Label>
              <Textarea
                id="reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder={`Please provide the reason for ${selectedStatus === "delayed" ? "delaying" : "cancelling"} this event...`}
                rows={4}
                className="resize-none"
              />
              <p className="text-xs text-gray-500">
                This reason will be visible to the admin and can help in future planning.
              </p>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={isLoading || ((selectedStatus === "delayed" || selectedStatus === "cancelled") && !reason.trim())}
          >
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Update Status
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
