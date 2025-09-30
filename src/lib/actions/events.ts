'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { GoogleCalendarService } from '@/lib/google/calendar'

// Helper para descriptografar tokens (implementação básica)
function decryptToken(encryptedToken: string): string {
  // TODO: Implementar descriptografia real usando pgcrypto
  return encryptedToken
}

export async function createEvent(formData: FormData) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const eventData = {
    user_id: user.id,
    calendar_id: formData.get('calendar_id') as string,
    summary: formData.get('summary') as string,
    description: formData.get('description') as string,
    start_time: formData.get('start_time') as string,
    end_time: formData.get('end_time') as string,
    all_day: formData.get('all_day') === 'true',
    location: formData.get('location') as string,
  }

  // Create in local database
  const { data: event, error } = await supabase
    .from('events')
    .insert(eventData)
    .select()
    .single()

  if (error) throw error

  // Sync to Google Calendar if credentials exist
  const { data: credentials } = await supabase
    .from('google_credentials')
    .select('*')
    .eq('user_id', user.id)
    .single()

  if (credentials) {
    try {
      const googleCalendar = new GoogleCalendarService(
        decryptToken(credentials.encrypted_access_token),
        decryptToken(credentials.encrypted_refresh_token)
      )

      const { data: calendarData } = await supabase
        .from('calendars')
        .select('google_calendar_id')
        .eq('id', eventData.calendar_id)
        .single()

      if (calendarData?.google_calendar_id) {
        const googleEventData = {
          summary: eventData.summary,
          description: eventData.description,
          start: {
            dateTime: eventData.start_time,
            timeZone: 'UTC',
          },
          end: {
            dateTime: eventData.end_time,
            timeZone: 'UTC',
          },
          location: eventData.location,
        }

        const googleEvent = await googleCalendar.createEvent(
          calendarData.google_calendar_id,
          googleEventData
        )
        
        // Update with Google event ID
        await supabase
          .from('events')
          .update({ 
            google_event_id: googleEvent.data.id,
            etag: googleEvent.data.etag 
          })
          .eq('id', event.id)
      }
    } catch (error) {
      console.error('Error syncing to Google:', error)
      // Continue without failing the local creation
    }
  }

  revalidatePath('/calendar')
  return event
}

export async function updateEvent(eventId: string, formData: FormData) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const updateData = {
    summary: formData.get('summary') as string,
    description: formData.get('description') as string,
    start_time: formData.get('start_time') as string,
    end_time: formData.get('end_time') as string,
    all_day: formData.get('all_day') === 'true',
    location: formData.get('location') as string,
    updated_at: new Date().toISOString(),
  }

  // Update local database
  const { data: event, error } = await supabase
    .from('events')
    .update(updateData)
    .eq('id', eventId)
    .eq('user_id', user.id)
    .select()
    .single()

  if (error) throw error

  // Sync to Google if applicable
  if (event.google_event_id) {
    try {
      const { data: credentials } = await supabase
        .from('google_credentials')
        .select('*')
        .eq('user_id', user.id)
        .single()

      if (credentials) {
        const googleCalendar = new GoogleCalendarService(
          decryptToken(credentials.encrypted_access_token),
          decryptToken(credentials.encrypted_refresh_token)
        )

        const { data: calendarData } = await supabase
          .from('calendars')
          .select('google_calendar_id')
          .eq('id', event.calendar_id)
          .single()

        if (calendarData?.google_calendar_id) {
          const googleEventData = {
            summary: updateData.summary,
            description: updateData.description,
            start: {
              dateTime: updateData.start_time,
              timeZone: 'UTC',
            },
            end: {
              dateTime: updateData.end_time,
              timeZone: 'UTC',
            },
            location: updateData.location,
          }

          await googleCalendar.updateEvent(
            calendarData.google_calendar_id,
            event.google_event_id,
            googleEventData
          )
        }
      }
    } catch (error) {
      console.error('Error syncing update to Google:', error)
    }
  }

  revalidatePath('/calendar')
  return event
}

export async function deleteEvent(eventId: string) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  // Get event data before deletion
  const { data: event } = await supabase
    .from('events')
    .select('*')
    .eq('id', eventId)
    .eq('user_id', user.id)
    .single()

  if (!event) throw new Error('Event not found')

  // Delete from Google Calendar if applicable
  if (event.google_event_id) {
    try {
      const { data: credentials } = await supabase
        .from('google_credentials')
        .select('*')
        .eq('user_id', user.id)
        .single()

      if (credentials) {
        const googleCalendar = new GoogleCalendarService(
          decryptToken(credentials.encrypted_access_token),
          decryptToken(credentials.encrypted_refresh_token)
        )

        const { data: calendarData } = await supabase
          .from('calendars')
          .select('google_calendar_id')
          .eq('id', event.calendar_id)
          .single()

        if (calendarData?.google_calendar_id) {
          await googleCalendar.deleteEvent(
            calendarData.google_calendar_id,
            event.google_event_id
          )
        }
      }
    } catch (error) {
      console.error('Error deleting from Google:', error)
    }
  }

  // Delete from local database
  const { error } = await supabase
    .from('events')
    .delete()
    .eq('id', eventId)
    .eq('user_id', user.id)

  if (error) throw error

  revalidatePath('/calendar')
}