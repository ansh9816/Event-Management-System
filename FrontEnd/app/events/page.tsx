import { Suspense } from "react"
import EventsHeader from "@/components/events/EventsHeader"
import EventsList from "@/components/events/EventsList"
import EventsLoading from "@/components/events/EventsLoading"

export const metadata = {
  title: "Events | EventHub",
  description: "Browse and discover exciting events near you",
}

export default function EventsPage() {
  return (
    <div className="pt-24 pb-16">
      <EventsHeader />
      <Suspense fallback={<EventsLoading />}>
        <EventsList />
      </Suspense>
    </div>
  )
}
