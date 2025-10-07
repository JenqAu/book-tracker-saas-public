import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, Eye, CheckCircle } from "lucide-react"

interface BookStatsProps {
  wishlistCount: number
  readingCount: number
  completedCount: number
}

export function BookStats({ wishlistCount, readingCount, completedCount }: BookStatsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-red-500" />
            <CardDescription>Wishlist</CardDescription>
          </div>
          <CardTitle className="text-3xl text-red-500">{wishlistCount}</CardTitle>
        </CardHeader>
      </Card>
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Eye className="h-5 w-5 text-blue-500" />
            <CardDescription>Currently Reading</CardDescription>
          </div>
          <CardTitle className="text-3xl text-blue-500">{readingCount}</CardTitle>
        </CardHeader>
      </Card>
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <CardDescription>Completed</CardDescription>
          </div>
          <CardTitle className="text-3xl text-green-500">{completedCount}</CardTitle>
        </CardHeader>
      </Card>
    </div>
  )
}