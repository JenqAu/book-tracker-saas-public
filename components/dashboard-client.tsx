"use client"

import type React from "react"

import { useState, useEffect } from "react"
import type { User } from "@supabase/supabase-js"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { Trash2, Plus, Search, Book } from "lucide-react"
import { BookStats } from "./book-stats"

interface Book {
  id: string
  title: string
  author: string
  status: "wishlist" | "reading" | "completed"
  created_at: string
}

interface DashboardClientProps {
  user: User
}

export function DashboardClient({ user }: Readonly<DashboardClientProps>) {
  const [books, setBooks] = useState<Book[]>([])
  const [filteredBooks, setFilteredBooks] = useState<Book[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isAddingBook, setIsAddingBook] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    status: "wishlist" as Book["status"],
  })
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    fetchBooks()

    const channel = supabase.channel('books-changes')
    channel.on('postgres_changes', { event: '*', schema: 'public', table: 'books' }, () => {
      fetchBooks()
    }).subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  useEffect(() => {
    filterBooks()
  }, [books, searchQuery, statusFilter])

  const fetchBooks = async () => {
    try {
      const response = await fetch("/api/books")
      const data = await response.json()
      if (response.ok) {
        setBooks(data.books || [])
      }
    } catch (error) {
      console.error("Error fetching books:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const filterBooks = () => {
    let filtered = books

    // Filter by status
    if (statusFilter !== "all") {
      filtered = filtered.filter((book) => book.status === statusFilter)
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (book) =>
          book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          book.author.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    setFilteredBooks(filtered)
  }

  const handleAddBook = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsAddingBook(true)

    try {
      const response = await fetch("/api/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newBook),
      })

      if (response.ok) {
        setNewBook({ title: "", author: "", status: "wishlist" })
        setIsDialogOpen(false)
        await fetchBooks()
      } else {
        const errorData = await response.json()
        console.error("Failed to add book:", errorData)
        alert(`Failed to add book: ${errorData.error || 'Unknown error'}`)
      }
    } catch (error) {
      console.error("Error adding book:", error)
      alert("Error adding book. Please try again.")
    } finally {
      setIsAddingBook(false)
    }
  }

  const handleDeleteBook = async (id: string) => {
    try {
      const response = await fetch(`/api/books/${id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        await fetchBooks()
      }
    } catch (error) {
      console.error("Error deleting book:", error)
    }
  }

  const handleUpdateStatus = async (id: string, status: Book["status"]) => {
    try {
      const response = await fetch(`/api/books/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      })

      if (response.ok) {
        await fetchBooks()
      }
    } catch (error) {
      console.error("Error updating book:", error)
    }
  }

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
    router.refresh()
  }

  const getStatusBadgeVariant = (status: Book["status"]) => {
    switch (status) {
      case "completed":
        return "default"
      case "reading":
        return "secondary"
      case "wishlist":
        return "outline"
      default:
        return "outline"
    }
  }

  const booksByStatus = {
    wishlist: filteredBooks.filter((b) => b.status === "wishlist"),
    reading: filteredBooks.filter((b) => b.status === "reading"),
    completed: filteredBooks.filter((b) => b.status === "completed"),
  }

  return (
    <div className="min-h-svh bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="border-b bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <Book className="h-8 w-8" />
              Book Tracker
            </h1>
            <p className="text-sm opacity-90">Welcome back, {user.email?.split('@')[0]}!</p>
          </div>
          <Button variant="outline" onClick={handleSignOut} className="bg-white/10 border-white/20 text-white hover:bg-white/20">
            Sign Out
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Inspirational Quote */}
        <Card className="mb-6 bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
          <CardContent className="pt-6">
            <blockquote className="text-center">
              <p className="text-lg italic text-indigo-700">
                "A reader lives a thousand lives before he dies. The man who never reads lives only one."
              </p>
              <footer className="mt-2 text-sm text-indigo-600">— George R.R. Martin</footer>
            </blockquote>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-6">
          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by title or author..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Books</SelectItem>
                <SelectItem value="wishlist">Wishlist</SelectItem>
                <SelectItem value="reading">Reading</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Book
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Book</DialogTitle>
                  <DialogDescription>Add a book to your reading list</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAddBook} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={newBook.title}
                      onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="author">Author</Label>
                    <Input
                      id="author"
                      value={newBook.author}
                      onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="status">Status</Label>
                    <Select
                      value={newBook.status}
                      onValueChange={(value) => setNewBook({ ...newBook, status: value as Book["status"] })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="wishlist">Wishlist</SelectItem>
                        <SelectItem value="reading">Reading</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button type="submit" className="w-full" disabled={isAddingBook}>
                    {isAddingBook ? "Adding..." : "Add Book"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Stats */}
          <BookStats
            wishlistCount={booksByStatus.wishlist.length}
            readingCount={booksByStatus.reading.length}
            completedCount={booksByStatus.completed.length}
          />

          {/* Books List */}
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="wishlist">Wishlist</TabsTrigger>
              <TabsTrigger value="reading">Reading</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="mt-6">
              <BookList
                books={filteredBooks}
                isLoading={isLoading}
                onDelete={handleDeleteBook}
                onUpdateStatus={handleUpdateStatus}
                getStatusBadgeVariant={getStatusBadgeVariant}
              />
            </TabsContent>
            <TabsContent value="wishlist" className="mt-6">
              <BookList
                books={booksByStatus.wishlist}
                isLoading={isLoading}
                onDelete={handleDeleteBook}
                onUpdateStatus={handleUpdateStatus}
                getStatusBadgeVariant={getStatusBadgeVariant}
              />
            </TabsContent>
            <TabsContent value="reading" className="mt-6">
              <BookList
                books={booksByStatus.reading}
                isLoading={isLoading}
                onDelete={handleDeleteBook}
                onUpdateStatus={handleUpdateStatus}
                getStatusBadgeVariant={getStatusBadgeVariant}
              />
            </TabsContent>
            <TabsContent value="completed" className="mt-6">
              <BookList
                books={booksByStatus.completed}
                isLoading={isLoading}
                onDelete={handleDeleteBook}
                onUpdateStatus={handleUpdateStatus}
                getStatusBadgeVariant={getStatusBadgeVariant}
              />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}

interface BookListProps {
  books: Book[]
  isLoading: boolean
  onDelete: (id: string) => void
  onUpdateStatus: (id: string, status: Book["status"]) => void
  getStatusBadgeVariant: (status: Book["status"]) => "default" | "secondary" | "outline"
}

function BookList({ books, isLoading, onDelete, onUpdateStatus, getStatusBadgeVariant }: Readonly<BookListProps>) {
  const getStatusLabel = (status: Book["status"]) => {
    switch (status) {
      case "wishlist":
        return "Wishlist"
      case "reading":
        return "Reading"
      case "completed":
        return "Completed"
      default:
        return "Unknown"
    }
  }

  if (isLoading) {
    return <p className="text-center text-muted-foreground py-8">Loading books...</p>
  }

  if (books.length === 0) {
    return <p className="text-center text-muted-foreground py-8">No books found. Add your first book to get started!</p>
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {books.map((book) => {
        const statusLabel = getStatusLabel(book.status)
        return (
          <Card key={book.id} className="hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer">
            <CardHeader>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <Book className="h-5 w-5 text-muted-foreground shrink-0" />
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-lg line-clamp-2">{book.title}</CardTitle>
                    <CardDescription className="mt-1">{book.author}</CardDescription>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => onDelete(book.id)} className="shrink-0 hover:bg-red-50 hover:text-red-600">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Select value={book.status} onValueChange={(value) => onUpdateStatus(book.id, value as Book["status"])}>
                <SelectTrigger>
                  <SelectValue>
                    <Badge variant={getStatusBadgeVariant(book.status)}>
                      {statusLabel}
                    </Badge>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="wishlist">Wishlist</SelectItem>
                  <SelectItem value="reading">Reading</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
