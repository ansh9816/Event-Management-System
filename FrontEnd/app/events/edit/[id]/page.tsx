import { Suspense } from "react"
import EventFormEdit from "@/components/events/EventFormEdit"
import EventFormLoading from "@/components/events/EventFormLoading"

interface EditEventPageProps {
  params: {
    id: string
  }
}

export const metadata = {
  title: "Edit Event | EventHub",
  description: "Edit your event details",
}

export default function EditEventPage({ params }: EditEventPageProps) {
  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Edit Event</h1>
          <Suspense fallback={<EventFormLoading />}>
            <EventFormEdit id={params.id} />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
