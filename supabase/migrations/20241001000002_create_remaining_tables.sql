-- Attachments metadata
CREATE TABLE public.attachments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id uuid REFERENCES public.events(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  storage_path text,
  filename text,
  content_type text,
  file_size bigint,
  uploaded_at timestamptz DEFAULT now(),
  google_attachment_id text
);

ALTER TABLE public.attachments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can access own attachments" ON public.attachments 
  FOR ALL USING (auth.uid() = user_id);

-- Sync metadata e watch channels
CREATE TABLE public.sync_metadata (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  calendar_id uuid REFERENCES public.calendars(id) UNIQUE,
  next_sync_token text,
  last_synced_at timestamptz,
  watch_channel_id text,
  watch_resource_id text,
  watch_expiration timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE public.sync_metadata ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can access own sync metadata" ON public.sync_metadata 
  FOR ALL USING (
    auth.uid() = (SELECT user_id FROM public.calendars WHERE id = calendar_id)
  );

-- Notifications queue
CREATE TABLE public.notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  event_id uuid REFERENCES public.events(id) ON DELETE CASCADE,
  notify_at timestamptz NOT NULL,
  sent boolean DEFAULT false,
  sent_at timestamptz,
  channel text NOT NULL CHECK (channel IN ('email', 'push', 'webhook')),
  payload jsonb NOT NULL,
  attempts int DEFAULT 0,
  max_attempts int DEFAULT 3,
  last_error text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Índices para notifications
CREATE INDEX idx_notifications_pending ON public.notifications(notify_at, sent) 
  WHERE NOT sent AND attempts < max_attempts;
CREATE INDEX idx_notifications_user_event ON public.notifications(user_id, event_id);

ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can access own notifications" ON public.notifications 
  FOR ALL USING (auth.uid() = user_id);

-- Storage buckets para anexos
INSERT INTO storage.buckets (id, name, public) 
VALUES ('attachments', 'attachments', false);

-- RLS for storage
CREATE POLICY "Users can upload own attachments" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'attachments' 
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can view own attachments" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'attachments' 
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can delete own attachments" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'attachments' 
    AND auth.uid()::text = (storage.foldername(name))[1]
  );