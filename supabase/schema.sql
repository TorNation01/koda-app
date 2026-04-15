-- Additional tables for Kōda app

-- Clients table: stores client organisations or individuals
create table clients (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  email text,
  phone text,
  address text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Invoices table: bills for a project and client
create table invoices (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid references projects(id) on delete cascade,
  client_id uuid references clients(id) on delete cascade,
  amount numeric(12,2) not null,
  due_date date,
  status text default 'pending', -- pending, paid, overdue
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);
