-- Starter schema only. Review and test all policies before production.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  display_name text,
  phone text,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.wallets (
  user_id uuid primary key references auth.users(id) on delete cascade,
  balance bigint not null default 0 check (balance >= 0),
  updated_at timestamptz not null default now()
);

create table if not exists public.deposits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  amount bigint not null check (amount > 0),
  method text not null,
  proof_path text,
  status text not null default 'pending' check (status in ('pending','success','failed')),
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  service text not null,
  country text not null,
  price bigint not null check (price > 0),
  status text not null default 'pending' check (status in ('pending','success','failed')),
  provider_order_id text,
  created_at timestamptz not null default now()
);

create table if not exists public.admin_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('admin','support'))
);

alter table public.profiles enable row level security;
alter table public.wallets enable row level security;
alter table public.deposits enable row level security;
alter table public.orders enable row level security;
alter table public.admin_roles enable row level security;

create policy "Users read own profile" on public.profiles
for select using (auth.uid() = id);
create policy "Users update own profile" on public.profiles
for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "Users read own wallet" on public.wallets
for select using (auth.uid() = user_id);
create policy "Users read own deposits" on public.deposits
for select using (auth.uid() = user_id);
create policy "Users create own deposit requests" on public.deposits
for insert with check (auth.uid() = user_id);
create policy "Users read own orders" on public.orders
for select using (auth.uid() = user_id);
create policy "Users read own admin role" on public.admin_roles
for select using (auth.uid() = user_id);

-- IMPORTANT:
-- Do not grant users direct UPDATE access to wallets, deposits.status, or orders.status.
-- Perform balance changes and status updates only through trusted server functions
-- after verifying payment/provider webhooks and the caller's admin role.
