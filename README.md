# 📚 Book Tracker SaaS

## 🚀 Quick Start

### Setup in 5 Minutes

1. **Clone & Install**

   ```bash
   git clone https://github.com/JenqAu/book-tracker-saas-public.git
   cd book-tracker-saas-public
   npm install
   ```
2. **Environment Setup**

   ```bash
   cp .env.example .env.local

   NEXT_PUBLIC_SUPABASE_URL=https://jsdancgdxaenixltacnf.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpzZGFuY2dkeGFlbml4bHRhY25mIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk3ODk2NjAsImV4cCI6MjA3NTM2NTY2MH0.ITQWBDWnhfpGpnjx_F3sjKEjKF_HjIZWFQjBI3ifUu4
   ```

   Add Supabase URL and anon key to `.env.local`
3. **Database Setup**

   - Run `scripts/001_create_books_table.sql`
4. **Run Locally**

   ```bash
   npm run dev
   ```

## 📖 Usage

1. **Sign up/Login** - Create an account or sign in
2. **Add Books** - Click "Add Book" to add books to your collection
3. **Track Progress** - Update book status (Wishlist → Reading → Completed)
4. **Search & Filter** - Use search bar and tabs to find specific books
5. **Manage Collection** - Edit or delete books as needed

## 📁 Project Structure

```
book-tracker-saas/
├── app/                    # Next.js app router
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Main dashboard
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   └── dashboard-client.tsx
├── lib/                   # Utilities and configurations
│   └── supabase/         # Supabase client setup
├── scripts/              # Database migrations
└── public/               # Static assets
```

## 📊 API Endpoints

- `GET /api/books` - Fetch user's books (with optional status filtering)
- `POST /api/books` - Add a new book
- `DELETE /api/books/[id]` - Delete a book
- `PATCH /api/books/[id]` - Update book status
