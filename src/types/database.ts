export interface Profile {
  id: string
  email?: string
  full_name?: string
  avatar_url?: string
  timezone: string
  created_at: string
  updated_at: string
}

export interface Calendar {
  id: string
  user_id: string
  google_calendar_id?: string
  summary?: string
  description?: string
  primary_calendar: boolean
  time_zone?: string
  created_at: string
  updated_at: string
}

export interface Event {
  id: string
  user_id: string
  calendar_id: string
  google_event_id?: string
  etag?: string
  status: 'confirmed' | 'tentative' | 'cancelled'
  summary: string
  description?: string
  start_time: string
  end_time: string
  all_day: boolean
  location?: string
  reminder_minutes: number[]
  created_at: string
  updated_at: string
  google_metadata?: Record<string, unknown>
  calendar?: Calendar
  attachments?: Attachment[]
}

export interface Attachment {
  id: string
  event_id: string
  user_id: string
  storage_path: string
  filename: string
  content_type: string
  file_size: number
  uploaded_at: string
  google_attachment_id?: string
}

export interface Notification {
  id: string
  user_id: string
  event_id: string
  notify_at: string
  sent: boolean
  sent_at?: string
  channel: 'email' | 'push' | 'webhook'
  payload: Record<string, unknown>
  attempts: number
  max_attempts: number
  last_error?: string
  created_at: string
  updated_at: string
}

export interface SyncMetadata {
  id: string
  calendar_id: string
  next_sync_token?: string
  last_synced_at?: string
  watch_channel_id?: string
  watch_resource_id?: string
  watch_expiration?: string
  created_at: string
  updated_at: string
}

export interface GoogleCredentials {
  id: string
  user_id: string
  google_user_id: string
  encrypted_access_token: string
  encrypted_refresh_token: string
  token_expiry?: string
  scope: string
  created_at: string
  updated_at: string
}