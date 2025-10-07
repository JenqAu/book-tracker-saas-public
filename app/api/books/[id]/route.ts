import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const supabase = await createClient()
    const { id } = await params

    // Verify user is authenticated
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Delete book (RLS ensures user can only delete their own books)
    const { error } = await supabase.from("books").delete().eq("id", id).eq("user_id", user.id)

    if (error) {
      console.error("Error deleting book:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ message: "Book deleted successfully" })
  } catch (error) {
    console.error("Unexpected error in DELETE /api/books/[id]:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const supabase = await createClient()
    const { id } = await params

    // Verify user is authenticated
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Parse request body
    const body = await request.json()
    const { title, author, status } = body

    // Build update object
    const updates: Record<string, string> = {}
    if (title) updates.title = title
    if (author) updates.author = author
    if (status) {
      if (!["wishlist", "reading", "completed"].includes(status)) {
        return NextResponse.json({ error: "Invalid status. Must be: wishlist, reading, or completed" }, { status: 400 })
      }
      updates.status = status
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: "No fields to update" }, { status: 400 })
    }

    // Update book (RLS ensures user can only update their own books)
    const { data: book, error } = await supabase
      .from("books")
      .update(updates)
      .eq("id", id)
      .eq("user_id", user.id)
      .select()
      .single()

    if (error) {
      console.error("Error updating book:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ book })
  } catch (error) {
    console.error("Unexpected error in PATCH /api/books/[id]:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
