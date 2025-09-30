import { createClient } from '@/lib/supabase/server'
import { CalendarView } from '@/components/calendar/calendar-view'
import type { Event, Calendar } from '@/types/database'

export default async function CalendarPage() {
  const supabase = await createClient()
  
  // Get current user
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Calendar</h1>
          <p className="text-muted-foreground mb-4">Please sign in to access your calendar</p>
        </div>
      </div>
    )
  }

  // Fetch user's calendars
  const { data: calendars = [] } = await supabase
    .from('calendars')
    .select('*')
    .eq('user_id', user.id)
    .order('summary', { ascending: true })

  // Fetch user's events with calendar data
  const { data: events = [] } = await supabase
    .from('events')
    .select(`
      *,
      calendar:calendars(*)
    `)
    .eq('user_id', user.id)
    .order('start_time', { ascending: true })

  // Check if Google is connected
  const { data: googleCredentials } = await supabase
    .from('google_credentials')
    .select('id')
    .eq('user_id', user.id)
    .single()

  const isGoogleConnected = !!googleCredentials

  return (
    <div className="container mx-auto px-4 py-8">
      <CalendarView
        initialEvents={events as Event[]}
        initialCalendars={calendars as Calendar[]}
        isGoogleConnected={isGoogleConnected}
      />
    </div>
  )
}