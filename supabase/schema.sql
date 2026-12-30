create table public.tasks (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  code text not null check (length(trim(code)) > 0),
  title text not null check (length(trim(title)) > 0),
  state text not null check (state in ('To Do', 'In Progress', 'Done')),
  description text,
  primary key (user_id, code)
);

alter table public.tasks enable row level security;

create policy "Users manage their own tasks"
  on public.tasks for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
