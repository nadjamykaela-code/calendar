'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { GoogleCalendarService } from '@/lib/google/calendar'
import type { Event } from '@/types/database'

// Helper para descriptografar tokens
function decryptToken(encryptedToken: string): string {
  // TODO: Implementar descriptografia real usando pgcrypto
  return encryptedToken
}

export async function syncCalendars() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const { data: credentials } = await supabase
    .from('google_credentials')
    .select('*')
    .eq('user_id', user.id)
    .single()

  if (!credentials) {
    throw new Error('Google credentials not found')
  }

  const googleCalendar = new GoogleCalendarService(
    decryptToken(credentials.encrypted_access_token),
    decryptToken(credentials.encrypted_refresh_token)
  )

  try {
    const calendarsResponse = await googleCalendar.listCalendars()
    const googleCalendars = calendarsResponse.data.items || []

    for (const googleCal of googleCalendars) {
      // Check if calendar already exists
      const { data: existingCalendar } = await supabase
        .from('calendars')
        .select('id')
        .eq('user_id', user.id)
        .eq('google_calendar_id', googleCal.id)
        .single()

      if (!existingCalendar) {
        // Create new calendar
        const calendarData = {
          user_id: user.id,
          summary: googleCal.summary || 'Untitled Calendar',
          description: googleCal.description || undefined,
          primary_calendar: googleCal.primary || false,
          time_zone: googleCal.timeZone || 'UTC',
          google_calendar_id: googleCal.id || undefined,
        }

        await supabase.from('calendars').insert(calendarData)
      } else {
        // Update existing calendar
        await supabase
          .from('calendars')
          .update({
            summary: googleCal.summary || 'Untitled Calendar',
            description: googleCal.description || undefined,
            primary_calendar: googleCal.primary || false,
            time_zone: googleCal.timeZone || 'UTC',
            updated_at: new Date().toISOString(),
          })
          .eq('id', existingCalendar.id)
      }
    }

    revalidatePath('/calendar')
    return { success: true, count: googleCalendars.length }
  } catch (error) {
    console.error('Error syncing calendars:', error)
    throw error
  }
}

export async function createCalendar(formData: FormData) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const calendarData = {
    user_id: user.id,
    summary: formData.get('name') as string,
    description: formData.get('description') as string,
    primary_calendar: false,
    time_zone: 'UTC',
  }

  // Create in local database
  const { data: calendar, error } = await supabase
    .from('calendars')
    .insert(calendarData)
    .select()
    .single()

  if (error) throw error

  // Optionally create in Google Calendar
  const createInGoogle = formData.get('create_in_google') === 'true'
  if (createInGoogle) {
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

        const googleCalendarData = {
          summary: calendarData.summary,
          description: calendarData.description,
        }

        const googleCal = await googleCalendar.createCalendar(googleCalendarData)
        
        // Update with Google calendar ID
        await supabase
          .from('calendars')
          .update({ 
            google_calendar_id: googleCal.data.id,
            etag: googleCal.data.etag 
          })
          .eq('id', calendar.id)
      }
    } catch (error) {
      console.error('Error creating in Google Calendar:', error)
      // Continue without failing the local creation
    }
  }

  revalidatePath('/calendar')
  return calendar
}

export async function updateCalendar(calendarId: string, formData: FormData) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const updateData = {
    summary: formData.get('name') as string,
    description: formData.get('description') as string,
    updated_at: new Date().toISOString(),
  }

  const { data: calendar, error } = await supabase
    .from('calendars')
    .update(updateData)
    .eq('id', calendarId)
    .eq('user_id', user.id)
    .select()
    .single()

  if (error) throw error

  revalidatePath('/calendar')
  return calendar
}

export async function deleteCalendar(calendarId: string) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  // Get calendar data before deletion
  const { data: calendar } = await supabase
    .from('calendars')
    .select('*')
    .eq('id', calendarId)
    .eq('user_id', user.id)
    .single()

  if (!calendar) throw new Error('Calendar not found')

  // Don't delete Google calendars, just remove the local reference
  if (calendar.google_calendar_id) {
    await supabase
      .from('calendars')
      .update({ google_calendar_id: null })
      .eq('id', calendarId)
  } else {
    // Delete local calendar entirely
    const { error } = await supabase
      .from('calendars')
      .delete()
      .eq('id', calendarId)
      .eq('user_id', user.id)

    if (error) throw error
  }

  revalidatePath('/calendar')
}