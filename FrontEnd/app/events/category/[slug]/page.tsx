import type { Metadata } from "next"
import CategoryHeader from "@/components/events/CategoryHeader"
import CategoryEvents from "@/components/events/CategoryEvents"

interface CategoryPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const resolvedParams = await params
  const categoryName = resolvedParams.slug.charAt(0).toUpperCase() + resolvedParams.slug.slice(1)

  return {
    title: `${categoryName} Events | EventHub`,
    description: `Browse all ${resolvedParams.slug} events on EventHub`,
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const resolvedParams = await params
  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <CategoryHeader slug={resolvedParams.slug} />
      <CategoryEvents slug={resolvedParams.slug} />
    </div>
  )
}
