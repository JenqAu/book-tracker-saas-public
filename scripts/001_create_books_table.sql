-- Create books table with proper schema
create table if not exists books (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade,
  title text not null,
  author text not null,
  status text check (status in ('reading', 'completed', 'wishlist')),
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table books enable row level security;

-- Create RLS policies for CRUD operations
create policy "Users can view their own books"
  on books for select
  using (auth.uid() = user_id);

create policy "Users can insert their own books"
  on books for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own books"
  on books for update
  using (auth.uid() = user_id);

create policy "Users can delete their own books"
  on books for delete
  using (auth.uid() = user_id);

-- Create index for better query performance
create index if not exists books_user_id_idx on books(user_id);
create index if not exists books_status_idx on books(status);
