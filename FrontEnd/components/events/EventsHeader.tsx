import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function EventsHeader() {
  return (
    <div className="bg-gray-50 py-12 mb-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Discover Events</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find and explore events that match your interests. From weddings to corporate events, we have something for
            everyone.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input type="text" placeholder="Search events..." className="pl-10 h-12" />
            </div>
            <Button className="h-12">Search</Button>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 justify-center">
            <Button variant="outline" size="sm">
              All Events
            </Button>
            <Button variant="outline" size="sm">
              Today
            </Button>
            <Button variant="outline" size="sm">
              This Weekend
            </Button>
            <Button variant="outline" size="sm">
              This Month
            </Button>
            <Button variant="outline" size="sm">
              Concerts
            </Button>
            <Button variant="outline" size="sm">
              Conferences
            </Button>
            <Button variant="outline" size="sm">
              Weddings
            </Button>
            <Button variant="outline" size="sm">
              Parties
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
