import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    const supabase = await createClient()

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")

    let query = supabase.from("books").select("*").eq("user_id", user.id).order("created_at", { ascending: false })

    if (status && status !== "all") {
      query = query.eq("status", status)
    }

    const { data: books, error } = await query

    if (error) {
      console.error("Error fetching books:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ books })
  } catch (error) {
    console.error("Unexpected error in GET /api/books:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient()

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { title, author, status } = body

    if (!title || !author || !status) {
      return NextResponse.json({ error: "Missing required fields: title, author, status" }, { status: 400 })
    }

    if (!["wishlist", "reading", "completed"].includes(status)) {
      return NextResponse.json({ error: "Invalid status. Must be: wishlist, reading, or completed" }, { status: 400 })
    }

    const { data: book, error } = await supabase
      .from("books")
      .insert({
        user_id: user.id,
        title,
        author,
        status,
      })
      .select()
      .single()

    if (error) {
      console.error("Database error:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ book }, { status: 201 })
  } catch (error) {
    console.error("Unexpected error in POST /api/books:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
