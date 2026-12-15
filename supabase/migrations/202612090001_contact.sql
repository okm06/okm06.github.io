-- Contact contents are accessible only to the backend and dashboard administrators.
create table if not exists public.portfolio_contacts (
  id uuid primary key,
  name text not null check (char_length(name) between 1 and 60),
  reply_to text not null check (char_length(reply_to) between 1 and 254),
  message text not null check (char_length(message) between 1 and 2000),
  client_hash text not null,
  payload_hash text not null,
  notification_status text not null default 'pending' check (notification_status in ('pending','sent','failed')),
  created_at timestamptz not null default now()
);
alter table public.portfolio_contacts enable row level security;
revoke all on public.portfolio_contacts from anon, authenticated;
grant select, insert, update on public.portfolio_contacts to service_role;
create index if not exists portfolio_contacts_created on public.portfolio_contacts(created_at);
create index if not exists portfolio_contacts_client on public.portfolio_contacts(client_hash,created_at);

-- Serialize reservations so concurrent requests cannot bypass the limits.
create or replace function public.reserve_portfolio_contact(
  p_id uuid, p_name text, p_reply_to text, p_message text, p_client_hash text, p_payload_hash text
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare existing public.portfolio_contacts%rowtype;
begin
  perform pg_advisory_xact_lock(24887314);
  select * into existing from public.portfolio_contacts where id = p_id;
  if found then
    if existing.payload_hash <> p_payload_hash then return jsonb_build_object('status','conflict'); end if;
    return jsonb_build_object('status','existing','notification',existing.notification_status);
  end if;
  if (select count(*) from public.portfolio_contacts where created_at > now() - interval '24 hours') >= 30
    or (select count(*) from public.portfolio_contacts where client_hash = p_client_hash and created_at > now() - interval '15 minutes') >= 3
  then return jsonb_build_object('status','limited'); end if;
  insert into public.portfolio_contacts(id,name,reply_to,message,client_hash,payload_hash)
    values(p_id,p_name,p_reply_to,p_message,p_client_hash,p_payload_hash);
  return jsonb_build_object('status','created','notification','pending');
end;
$$;
revoke all on function public.reserve_portfolio_contact(uuid,text,text,text,text,text) from public, anon, authenticated;
grant execute on function public.reserve_portfolio_contact(uuid,text,text,text,text,text) to service_role;
