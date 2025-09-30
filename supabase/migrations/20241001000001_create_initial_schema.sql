-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Profiles table
CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text,
  full_name text,
  avatar_url text,
  timezone text DEFAULT 'UTC',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own profile" ON public.profiles 
  FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles 
  FOR UPDATE USING (auth.uid() = id);

-- Google credentials table
CREATE TABLE public.google_credentials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  google_user_id text NOT NULL,
  encrypted_access_token text,
  encrypted_refresh_token text,
  token_expiry timestamptz,
  scope text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, google_user_id)
);

ALTER TABLE public.google_credentials ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can access own credentials" ON public.google_credentials 
  FOR ALL USING (auth.uid() = user_id);

-- Calendars table
CREATE TABLE public.calendars (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  google_calendar_id text,
  summary text,
  description text,
  primary_calendar boolean DEFAULT false,
  time_zone text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE public.calendars ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can access own calendars" ON public.calendars 
  FOR ALL USING (auth.uid() = user_id);

-- Events table
CREATE TABLE public.events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  calendar_id uuid REFERENCES public.calendars(id) ON DELETE CASCADE,
  google_event_id text,
  etag text,
  status text CHECK (status IN ('confirmed', 'tentative', 'cancelled')),
  summary text NOT NULL,
  description text,
  start_time timestamptz NOT NULL,
  end_time timestamptz NOT NULL,
  all_day boolean DEFAULT false,
  location text,
  reminder_minutes integer[] DEFAULT '{10}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  google_metadata jsonb,
  CONSTRAINT valid_time_range CHECK (end_time > start_time)
);

-- Indexes for performance
CREATE INDEX idx_events_user_time ON public.events(user_id, start_time DESC);
CREATE INDEX idx_events_calendar_time ON public.events(calendar_id, start_time DESC);
CREATE INDEX idx_events_google_id ON public.events(google_event_id) WHERE google_event_id IS NOT NULL;

ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can access own events" ON public.events 
  FOR ALL USING (auth.uid() = user_id);