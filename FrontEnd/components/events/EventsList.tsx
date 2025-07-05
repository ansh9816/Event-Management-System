"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import EventCard from "@/components/events/EventCard"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Event } from "@/lib/types"
import { fetchEvents } from "@/lib/api"

export default function EventsList() {
  const [events, setEvents] = useState<Event[]>([])
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [activeFilter, setActiveFilter] = useState("all")

  useEffect(() => {
    const getEvents = async () => {
      try {
        setIsLoading(true)
        const data = await fetchEvents(page)
        if (data.length === 0) {
          setHasMore(false)
        } else {
          const newEvents = page === 1 ? data : [...events, ...data]
          setEvents(newEvents)
          applyFilter(activeFilter, newEvents)
        }
      } catch (error) {
        console.error("Error fetching events:", error)
      } finally {
        setIsLoading(false)
      }
    }

    getEvents()
  }, [page])

  const applyFilter = (filter: string, eventsList: Event[] = events) => {
    setActiveFilter(filter)

    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const weekend = new Date(now)
    weekend.setDate(now.getDate() + (6 - now.getDay()))
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0)

    switch (filter) {
      case "today":
        setFilteredEvents(
          eventsList.filter((event) => {
            const eventDate = new Date(event.date)
            return eventDate >= today && eventDate < new Date(today.getTime() + 24 * 60 * 60 * 1000)
          }),
        )
        break
      case "weekend":
        setFilteredEvents(
          eventsList.filter((event) => {
            const eventDate = new Date(event.date)
            return eventDate >= today && eventDate <= weekend
          }),
        )
        break
      case "month":
        setFilteredEvents(
          eventsList.filter((event) => {
            const eventDate = new Date(event.date)
            return eventDate >= today && eventDate <= endOfMonth
          }),
        )
        break
      case "concert":
      case "conference":
      case "wedding":
      case "party":
      case "charity":
      case "seminar":
        setFilteredEvents(eventsList.filter((event) => event.category.toLowerCase() === filter))
        break
      case "favorites":
        const storedFavorites = localStorage.getItem("favoriteEvents")
        const favoriteIds = storedFavorites ? JSON.parse(storedFavorites) : []
        setFilteredEvents(eventsList.filter((event) => favoriteIds.includes(event.id)))
        break
      default:
        setFilteredEvents(eventsList)
    }
  }

  const handleLoadMore = () => {
    setPage((prev) => prev + 1)
  }

  const handleDelete = (id: string) => {
    const updatedEvents = events.filter((event) => event.id !== id)
    setEvents(updatedEvents)
    applyFilter(activeFilter, updatedEvents)
  }

  const handleToggleFavorite = (event: Event) => {
    // Get current favorites from local storage
    const storedFavorites = localStorage.getItem("favoriteEvents")
    const favoriteIds = storedFavorites ? JSON.parse(storedFavorites) : []

    // Toggle favorite status
    if (favoriteIds.includes(event.id)) {
      const updatedFavorites = favoriteIds.filter((id: string) => id !== event.id)
      localStorage.setItem("favoriteEvents", JSON.stringify(updatedFavorites))
    } else {
      favoriteIds.push(event.id)
      localStorage.setItem("favoriteEvents", JSON.stringify(favoriteIds))
    }

    // If we're on the favorites filter, update the displayed events
    if (activeFilter === "favorites") {
      applyFilter("favorites")
    }
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  return (
    <div className="container mx-auto px-4">
      <Tabs defaultValue="all" className="mb-8" onValueChange={applyFilter}>
        <TabsList className="grid grid-cols-4 md:grid-cols-8 gap-2">
          <TabsTrigger value="all">All Events</TabsTrigger>
          <TabsTrigger value="today">Today</TabsTrigger>
          <TabsTrigger value="weekend">This Weekend</TabsTrigger>
          <TabsTrigger value="month">This Month</TabsTrigger>
          <TabsTrigger value="concert">Concerts</TabsTrigger>
          <TabsTrigger value="conference">Conferences</TabsTrigger>
          <TabsTrigger value="wedding">Weddings</TabsTrigger>
          <TabsTrigger value="favorites">Favorites</TabsTrigger>
        </TabsList>
      </Tabs>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {filteredEvents.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            onDelete={handleDelete}
            onToggleFavorite={() => handleToggleFavorite(event)}
            isFavorite={(() => {
              const storedFavorites = localStorage.getItem("favoriteEvents")
              const favoriteIds = storedFavorites ? JSON.parse(storedFavorites) : []
              return favoriteIds.includes(event.id)
            })()}
          />
        ))}
      </motion.div>

      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="h-96 bg-gray-200 rounded-lg animate-pulse"></div>
          ))}
        </div>
      )}

      {hasMore && filteredEvents.length > 0 && (
        <div className="text-center mt-12">
          <Button size="lg" onClick={handleLoadMore} disabled={isLoading}>
            {isLoading ? "Loading..." : "Load More"}
          </Button>
        </div>
      )}

      {!hasMore && filteredEvents.length > 0 && (
        <div className="text-center mt-12 text-gray-600">
          <p>You've reached the end of the list.</p>
        </div>
      )}

      {!isLoading && filteredEvents.length === 0 && (
        <div className="text-center py-16">
          <h3 className="text-2xl font-semibold mb-4">No events found</h3>
          <p className="text-gray-600 mb-8">
            There are no events matching your criteria. Try adjusting your filters or create a new event.
          </p>
          <Button asChild>
            <a href="/events/create">Create Event</a>
          </Button>
        </div>
      )}
    </div>
  )
}
