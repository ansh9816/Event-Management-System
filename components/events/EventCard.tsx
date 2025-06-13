"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Calendar, MapPin, DollarSign, Users, Heart, MoreVertical, Trash, Edit, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useToast } from "@/components/ui/use-toast"
import { useAuth } from "@/lib/auth/auth-provider"
import { deleteEvent, duplicateEvent } from "@/lib/api"
import type { Event } from "@/lib/types"

interface EventCardProps {
  event: Event
  onDelete?: (id: string) => void
  onToggleFavorite?: (event: Event) => void
  isFavorite?: boolean
}

export default function EventCard({ event, onDelete, onToggleFavorite, isFavorite = false }: EventCardProps) {
  const [isDeleting, setIsDeleting] = useState(false)
  const [isDuplicating, setIsDuplicating] = useState(false)
  const [isFavorited, setIsFavorited] = useState(isFavorite)
  const { toast } = useToast()
  const { user } = useAuth()

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const formatPrice = (price: number) => {
    if (price === 0) return "Free"
    return `$${price.toFixed(2)}`
  }

  const handleDelete = async () => {
    try {
      setIsDeleting(true)
      await deleteEvent(event.id)
      toast({
        title: "Event deleted",
        description: "The event has been successfully deleted.",
      })
      onDelete?.(event.id)
    } catch (error) {
      console.error("Error deleting event:", error)
      toast({
        title: "Error",
        description: "Failed to delete the event. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsDeleting(false)
    }
  }

  const handleDuplicate = async () => {
    try {
      setIsDuplicating(true)
      const duplicatedEvent = await duplicateEvent(event.id)
      toast({
        title: "Event duplicated",
        description: "The event has been successfully duplicated.",
      })
      // Optionally refresh the list or navigate to the new event
    } catch (error) {
      console.error("Error duplicating event:", error)
      toast({
        title: "Error",
        description: "Failed to duplicate the event. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsDuplicating(false)
    }
  }

  const handleToggleFavorite = () => {
    setIsFavorited(!isFavorited)
    onToggleFavorite?.(event)

    toast({
      title: isFavorited ? "Removed from favorites" : "Added to favorites",
      description: isFavorited
        ? "The event has been removed from your favorites."
        : "The event has been added to your favorites.",
    })
  }

  const isOwner = user && (user.role === "admin" || (user.role === "organizer" && event.organizerId === user.id))

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <motion.div
      variants={item}
      className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 transition-shadow hover:shadow-lg"
    >
      <div className="relative">
        <Link href={`/events/${event.id}`}>
          <div className="relative h-48 w-full overflow-hidden">
            <Image
              src={event.image || "/placeholder.svg"}
              alt={event.title}
              fill
              className="object-cover transition-transform duration-300 hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        </Link>
        <div className="absolute top-4 left-4">
          <Badge
            className={`${
              event.category === "concert"
                ? "bg-purple-500"
                : event.category === "conference"
                  ? "bg-blue-500"
                  : event.category === "wedding"
                    ? "bg-pink-500"
                    : event.category === "party"
                      ? "bg-orange-500"
                      : event.category === "charity"
                        ? "bg-green-500"
                        : "bg-gray-500"
            } hover:${
              event.category === "concert"
                ? "bg-purple-600"
                : event.category === "conference"
                  ? "bg-blue-600"
                  : event.category === "wedding"
                    ? "bg-pink-600"
                    : event.category === "party"
                      ? "bg-orange-600"
                      : event.category === "charity"
                        ? "bg-green-600"
                        : "bg-gray-600"
            } text-white`}
          >
            {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
          </Badge>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm hover:bg-white rounded-full h-8 w-8 p-1.5"
          onClick={handleToggleFavorite}
        >
          <Heart
            className={`h-full w-full transition-colors ${isFavorited ? "fill-red-500 text-red-500" : "text-gray-600"}`}
          />
        </Button>
      </div>
      <div className="p-5">
        <Link href={`/events/${event.id}`}>
          <h3 className="text-xl font-bold mb-2 hover:text-primary transition-colors line-clamp-1">{event.title}</h3>
        </Link>
        <p className="text-gray-600 mb-4 line-clamp-2">{event.description}</p>
        <div className="space-y-2 text-sm">
          <div className="flex items-center text-gray-700">
            <Calendar className="h-4 w-4 mr-2 text-primary" />
            <span>{formatDate(event.date)}</span>
          </div>
          <div className="flex items-center text-gray-700">
            <MapPin className="h-4 w-4 mr-2 text-primary" />
            <span className="line-clamp-1">{event.location}</span>
          </div>
          <div className="flex items-center text-gray-700">
            <DollarSign className="h-4 w-4 mr-2 text-primary" />
            <span>{formatPrice(event.price)}</span>
          </div>
          <div className="flex items-center text-gray-700">
            <Users className="h-4 w-4 mr-2 text-primary" />
            <span>{event.attendees} attendees</span>
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between">
          <div className="text-sm text-gray-600">
            By <span className="font-medium">{event.organizer}</span>
          </div>
          {isOwner && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link href={`/events/edit/${event.id}`} className="cursor-pointer">
                    <Edit className="mr-2 h-4 w-4" />
                    <span>Edit</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleDuplicate} disabled={isDuplicating} className="cursor-pointer">
                  <Copy className="mr-2 h-4 w-4" />
                  <span>{isDuplicating ? "Duplicating..." : "Duplicate"}</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="cursor-pointer text-destructive focus:text-destructive"
                >
                  <Trash className="mr-2 h-4 w-4" />
                  <span>{isDeleting ? "Deleting..." : "Delete"}</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    </motion.div>
  )
}
