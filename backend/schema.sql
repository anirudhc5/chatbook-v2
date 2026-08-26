create extension if not exists vector;
create type document_status as enum ('failure', 'loading', 'success');


create table documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) not null,
  created_at timestamptz not null default now(),
  filename text not null,
  bucket_path text not null,
  status document_status not null default 'loading'
);

alter table documents enable row level security;

create policy "Enable all for users based on user_id"
on public.documents
as permissive
for all
to authenticated
using ( (select auth.uid()) = user_id )
with check ( (select auth.uid()) = user_id );


create table chunks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) not null,
  document_id uuid references documents(id) on delete cascade not null,
  page_number int not null,
  content text not null,
  embedding vector(768),
  created_at timestamptz not null default now()
);

alter table chunks enable row level security;

create policy "Enable all for users based on user_id"
on public.chunks
as permissive
for all
to authenticated
using ( (select auth.uid()) = user_id )
with check ( (select auth.uid()) = user_id );


create index chunks_user_id_idx on chunks (user_id);
create index chunks_document_id_idx on chunks (document_id);
create index chunks_embedding_idx on chunks
  using hnsw (embedding vector_cosine_ops);


create table conversations (
  id uuid primary key default gen_random_uuid(),
  title text,
  user_id uuid references auth.users(id) not null,
  document_id uuid references documents(id) on delete cascade not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table conversations enable row level security;

create policy "Enable all for users based on user_id"
on public.conversations
as permissive
for all
to authenticated
using ( (select auth.uid()) = user_id )
with check ( (select auth.uid()) = user_id );

create index conversations_user_id_idx on conversations (user_id);
create index conversations_document_id_idx on conversations (document_id);


create table messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid references conversations(id) on delete cascade not null,
  user_id uuid references auth.users(id) not null,
  is_user boolean not null,
  content text not null,
  error text,
  created_at timestamptz not null default now()
);

alter table messages enable row level security;

create policy "Enable all for users based on user_id"
on public.messages
as permissive
for all
to authenticated
using ( (select auth.uid()) = user_id )
with check ( (select auth.uid()) = user_id );

create index messages_conversation_id_idx on messages (conversation_id);
create index messages_user_id_idx on messages (user_id);


create or replace function bump_conversation_updated_at()
returns trigger as $$
begin
  update conversations
  set updated_at = now()
  where id = new.conversation_id;
  return new;
end;
$$ language plpgsql security definer;

create trigger trg_bump_conversation_updated_at
after insert on messages
for each row
execute function bump_conversation_updated_at();