// Sample events: 2 per category (Weddings, Concerts, Conferences, Seminars, Festivals)
// Shaped to match EventCard.tsx (Date, Price, Category.Category_name, Organizer.name, attendee[])

const daysFromNow = (n: number) => {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return d.toISOString()
}

const raw = [
  // Weddings
  { t: "Royal Palace Wedding", d: "A grand royal wedding with traditional rituals, live music and a gala dinner.", c: "Weddings", l: "Shimla, Himachal Pradesh", day: 3, time: "06:00 PM", p: 0, a: 220 },
  { t: "Beachside Dream Wedding", d: "An elegant sunset wedding ceremony by the sea with reception and dance floor.", c: "Weddings", l: "Goa", day: 18, time: "05:30 PM", p: 0, a: 150 },

  // Concerts
  { t: "Live Music Night", d: "An evening of live bands, acoustic sets and open mic performances.", c: "Concerts", l: "Mall Road, Shimla", day: 5, time: "07:30 PM", p: 499, a: 310 },
  { t: "Rock Fest Live", d: "Top rock bands performing back to back under the open sky.", c: "Concerts", l: "Delhi", day: 22, time: "06:00 PM", p: 899, a: 540 },

  // Conferences
  { t: "Tech Innovators Summit 2026", d: "Talks and workshops on AI, cloud and web development by industry leaders.", c: "Conferences", l: "Chandigarh", day: 8, time: "10:00 AM", p: 999, a: 380 },
  { t: "Global Business Conference", d: "Leaders and entrepreneurs discuss growth, funding and market trends.", c: "Conferences", l: "Gurugram", day: 28, time: "09:30 AM", p: 1499, a: 260 },

  // Seminars
  { t: "Career Guidance Seminar", d: "Experts share tips on resumes, interviews and building a strong career.", c: "Seminars", l: "Solan, Himachal Pradesh", day: 11, time: "11:00 AM", p: 0, a: 140 },
  { t: "Digital Marketing Seminar", d: "Learn SEO, social media and ads strategy from working professionals.", c: "Seminars", l: "Dharamshala", day: 33, time: "02:00 PM", p: 299, a: 95 },

  // Festivals
  { t: "Food & Street Fest", d: "50+ food stalls, cooking contests and live cooking demos.", c: "Festivals", l: "Manali", day: 14, time: "12:00 PM", p: 199, a: 720 },
  { t: "Winter Carnival", d: "Folk dances, games, handicraft stalls and a spectacular fireworks show.", c: "Festivals", l: "Kullu", day: 40, time: "04:00 PM", p: 150, a: 650 },
]

export const sampleEvents: any[] = raw.map((e, i) => ({
  _id: `sample-${i + 1}`,
  // card uses both spellings in different places, so provide both
  Event_title: e.t,
  title: e.t,
  Description: e.d,
  description: e.d,
  Date: daysFromNow(e.day),
  Time: e.time,
  location: e.l,
  Price: e.p,
  Category: { Category_name: e.c },
  Organizer: { name: "EventHub Team" },
  attendee: Array.from({ length: e.a }, (_, k) => `user-${k}`),
  image: "/placeholder.svg",
}))