"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import EventCard from "@/components/events/EventCard"
import type { Event } from "@/lib/types"
import { fetchEvents } from "@/lib/api"

export default function FavoritesList() {
  const [favorites, setFavorites] = useState<Event[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        setIsLoading(true)

        // Get favorite IDs from localStorage
        const storedFavorites = localStorage.getItem("favoriteEvents")
        const favoriteIds = storedFavorites ? JSON.parse(storedFavorites) : []

        if (favoriteIds.length === 0) {
          setFavorites([])
          setIsLoading(false)
          return
        }

        // Fetch all events and filter by favorite IDs
        const allEvents = await fetchEvents(1, 100) // Fetch a large number to ensure we get all events
        const favoriteEvents = allEvents.filter((event) => favoriteIds.includes(event.id))

        setFavorites(favoriteEvents)
      } catch (error) {
        console.error("Error loading favorites:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadFavorites()

    // Add event listener for storage changes
    const handleStorageChange = () => {
      loadFavorites()
    }

    window.addEventListener("storage", handleStorageChange)

    return () => {
      window.removeEventListener("storage", handleStorageChange)
    }
  }, [])

  const handleToggleFavorite = (event: Event) => {
    // Get current favorites from local storage
    const storedFavorites = localStorage.getItem("favoriteEvents")
    const favoriteIds = storedFavorites ? JSON.parse(storedFavorites) : []

    // Remove from favorites
    const updatedFavoriteIds = favoriteIds.filter((id: string) => id !== event.id)
    localStorage.setItem("favoriteEvents", JSON.stringify(updatedFavoriteIds))

    // Update UI
    setFavorites(favorites.filter((fav) => fav.id !== event.id))

    // Dispatch storage event to notify other components
    window.dispatchEvent(new Event("storage"))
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
    <div className="container mx-auto px-4 py-12">
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="h-96 bg-gray-200 rounded-lg animate-pulse"></div>
          ))}
        </div>
      ) : favorites.length > 0 ? (
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {favorites.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onToggleFavorite={() => handleToggleFavorite(event)}
              isFavorite={true}
            />
          ))}
        </motion.div>
      ) : (
        <div className="text-center py-16">
          <div className="flex justify-center mb-6">
            <div className="bg-gray-100 p-4 rounded-full">
              <Heart className="h-10 w-10 text-gray-400" />
            </div>
          </div>
          <h3 className="text-2xl font-semibold mb-4">No favorite events yet</h3>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Start adding events to your favorites by clicking the heart icon on any event card.
          </p>
          <Button asChild>
            <a href="/events">Browse Events</a>
          </Button>
        </div>
      )}
    </div>
  )
}
