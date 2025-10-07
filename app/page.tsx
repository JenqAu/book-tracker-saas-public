import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 p-6">
      <div className="flex flex-col items-center gap-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight">Book Tracker</h1>
        <p className="text-lg text-muted-foreground max-w-md">
          Keep track of your reading journey. Organize books by status and never lose track of what to read next.
        </p>
      </div>
      <div className="flex gap-4">
        <Button asChild size="lg">
          <Link href="/auth/login">Login</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/auth/signup">Sign Up</Link>
        </Button>
      </div>
    </div>
  )
}
