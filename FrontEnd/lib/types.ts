export interface User {
  _id?: string
  id?: string
  name: string
  email: string
  phone?: string | number
  address?: string
  role: "admin" | "organizer" | "attendee"
  status?: "Active" | "inActive" | "Expiry Soon" | "Expired"
  membershipType?: "inner" | "outer"
  image?: string | File | null
  assignedEvents?: any[]
  favorate_events?: any[]
  registered_attendees?: any[]
  createdAt?: string
  updatedAt?: string
  createdBy?: any
}

export interface Event {
  _id?: string
  id?: string
  title?: string
  Event_title?: string
  description?: string
  Description?: string
  date?: string | Date
  Date?: string | Date
  time?: string
  Time?: string
  location?: string
  Category?: any
  category?: any
  Price?: number | string
  price?: number | string
  image?: any
  organizer?: any
  organizerId?: string
  attendees?: number
  attendee?: any[]
  status?: "active" | "inactive" | "postpond"
  eventstatus?: "Upcoming" | "Delayed" | "Completed" | "Cancelled"
  attendanceStatus?: "pending" | "attended" | "not_attended"
  Event_update_messege?: string
  createdBy?: any
  isFeatured?: boolean
  createdAt?: string
  updatedAt?: string
  entrycode?: string
}

export interface Category {
  _id?: string
  id?: string
  name?: string
  Category_name?: string
  description?: string
  slug?: string
  image?: string
  icon?: string
  eventCount?: number
  createdBy?: any
}

export interface Booking {
  _id?: string
  id?: string
  userId: string
  eventId: string
  bookingDate: string
  status: "confirmed" | "cancelled"
  event: Event
}

export interface Testimonial {
  _id?: string
  id?: string
  name: string
  role: string
  content: string
  avatar: string
  rating?: number
}

