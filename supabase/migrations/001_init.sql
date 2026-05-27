-- Init schema for Lumina AI

create extension if not exists "uuid-ossp";

create table if not exists profiles (
  id uuid primary key default uuid_generate_v4(),
  full_name text,
  username text,
  avatar_url text,
  email text not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz
);

create table if not exists reports (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references profiles(id) on delete cascade,
  website_url text not null,
  status text not null default 'pending',
  overall_score int,
  title text,
  created_at timestamptz not null default now(),
  updated_at timestamptz
);

create table if not exists analysis_results (
  id uuid primary key default uuid_generate_v4(),
  report_id uuid not null references reports(id) on delete cascade,
  ux_score int not null,
  seo_score int not null,
  accessibility_score int not null,
  performance_score int not null,
  insights text not null,
  recommendations text not null,
  details jsonb,
  created_at timestamptz not null default now()
);

create table if not exists screenshots (
  id uuid primary key default uuid_generate_v4(),
  report_id uuid not null references reports(id) on delete cascade,
  image_url text not null,
  device_type text not null,
  created_at timestamptz not null default now()
);

create table if not exists subscriptions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references profiles(id) on delete cascade,
  plan text not null default 'free',
  usage_count int not null default 0,
  renewal_date timestamptz not null default (now() + interval '30 days'),
  created_at timestamptz not null default now()
);

create index if not exists idx_reports_user_id on reports(user_id);
create index if not exists idx_analysis_results_report_id on analysis_results(report_id);
create index if not exists idx_screenshots_report_id on screenshots(report_id);
create index if not exists idx_subscriptions_user_id on subscriptions(user_id);

alter table profiles enable row level security;
alter table reports enable row level security;
alter table analysis_results enable row level security;
alter table screenshots enable row level security;
alter table subscriptions enable row level security;

create policy "Profiles can read their own row" on profiles
  for select using (auth.uid() = id);
create policy "Profiles can insert their own row" on profiles
  for insert with check (auth.uid() = id);
create policy "Profiles can update their own row" on profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Reports can be accessed by owner" on reports
  for select using (auth.uid() = user_id);
create policy "Reports can be inserted by authenticated users" on reports
  for insert with check (auth.uid() = user_id);
create policy "Reports can be updated by owner" on reports
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Analysis results can be accessed by report owner" on analysis_results
  for select using (exists (select 1 from reports where reports.id = analysis_results.report_id and reports.user_id = auth.uid()));
create policy "Analysis results can be inserted by authenticated users" on analysis_results
  for insert with check (exists (select 1 from reports where reports.id = report_id and reports.user_id = auth.uid()));

create policy "Screenshots can be accessed by report owner" on screenshots
  for select using (exists (select 1 from reports where reports.id = screenshots.report_id and reports.user_id = auth.uid()));
create policy "Screenshots can be inserted by authenticated users" on screenshots
  for insert with check (exists (select 1 from reports where reports.id = report_id and reports.user_id = auth.uid()));

create policy "Subscriptions can be accessed by owner" on subscriptions
  for select using (auth.uid() = user_id);
create policy "Subscriptions can be inserted by owner" on subscriptions
  for insert with check (auth.uid() = user_id);
create policy "Subscriptions can be updated by owner" on subscriptions
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
