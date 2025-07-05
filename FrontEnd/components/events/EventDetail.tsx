"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { format } from "date-fns"
import { Calendar, MapPin, Users, Clock, Tag, Edit, Trash2, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useToast } from "@/components/ui/use-toast"
import { fetchEvent, deleteEvent } from "@/lib/api"
import type { Event } from "@/lib/types"
import { useRouter } from "next/navigation"

interface EventDetailProps {
  id: string
}

export default function EventDetail({ id }: EventDetailProps) {
  const [event, setEvent] = useState<Event | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const { toast } = useToast()
  const router = useRouter()

  useEffect(() => {
    const getEvent = async () => {
      try {
        const data = await fetchEvent(id)
        setEvent(data)
      } catch (error) {
        console.error("Error fetching event:", error)
        toast({
          title: "Error",
          description: "Failed to load event details. Please try again.",
          variant: "destructive",
        })
      } finally {
        setIsLoading(false)
      }
    }

    getEvent()
  }, [id, toast])

  const handleDelete = async () => {
    try {
      await deleteEvent(id)
      toast({
        title: "Event deleted",
        description: "The event has been successfully deleted.",
      })
      router.push("/events")
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete the event. Please try again.",
        variant: "destructive",
      })
    }
  }

  if (isLoading) {
    return <div className="container mx-auto px-4">Loading...</div>
  }

  if (!event) {
    return (
      <div className="container mx-auto px-4 text-center py-16">
        <h2 className="text-2xl font-semibold mb-4">Event not found</h2>
        <p className="text-gray-600 mb-8">The event you're looking for doesn't exist or has been removed.</p>
        <Button asChild>
          <Link href="/events">Back to Events</Link>
        </Button>
      </div>
    )
  }

  return (
    <>
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="relative h-96 rounded-lg overflow-hidden mb-8">
            <Image
              src={event.image || "/placeholder.svg?height=800&width=1200"}
              alt={event.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-4">
                <Badge variant="outline" className="text-primary border-primary">
                  {event.category}
                </Badge>
                <Badge variant="outline" className="text-green-600 border-green-600">
                  {new Date(event.date) > new Date() ? "Upcoming" : "Past"}
                </Badge>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold mb-4">{event.title}</h1>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="flex items-center text-gray-600">
                  <Calendar className="h-5 w-5 mr-2 text-primary" />
                  <span>{format(new Date(event.date), "EEEE, MMMM d, yyyy")}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Clock className="h-5 w-5 mr-2 text-primary" />
                  <span>{format(new Date(event.date), "h:mm a")}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <MapPin className="h-5 w-5 mr-2 text-primary" />
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Users className="h-5 w-5 mr-2 text-primary" />
                  <span>{event.attendees} attending</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Tag className="h-5 w-5 mr-2 text-primary" />
                  <span>${event.price.toFixed(2)}</span>
                </div>
              </div>

              <Separator className="mb-8" />

              <div className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">About This Event</h2>
                <div className="prose max-w-none">
                  <p className="text-gray-700 whitespace-pre-line">{event.description}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 mb-8">
                <Button asChild>
                  <Link href={`/events/register/${event.id}`}>Register Now</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href={`/events/edit/${event.id}`}>
                    <Edit className="mr-2 h-4 w-4" />
                    Edit Event
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                  onClick={() => setShowDeleteDialog(true)}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Event
                </Button>
                <Button variant="outline">
                  <Share2 className="mr-2 h-4 w-4" />
                  Share
                </Button>
              </div>
            </div>

            <div className="w-full md:w-80 bg-gray-50 p-6 rounded-lg h-fit">
              <h3 className="text-xl font-semibold mb-4">Event Details</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-700">Date & Time</h4>
                  <p className="text-gray-600">{format(new Date(event.date), "EEEE, MMMM d, yyyy")}</p>
                  <p className="text-gray-600">{format(new Date(event.date), "h:mm a")}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-700">Location</h4>
                  <p className="text-gray-600">{event.location}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-700">Price</h4>
                  <p className="text-gray-600">${event.price.toFixed(2)}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-700">Organizer</h4>
                  <p className="text-gray-600">{event.organizer}</p>
                </div>
              </div>

              <Separator className="my-6" />

              <Button className="w-full">Register Now</Button>
            </div>
          </div>
        </div>
      </div>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the event "{event.title}" and remove it from
              our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
