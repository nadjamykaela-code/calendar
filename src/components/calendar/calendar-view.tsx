'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CalendarDays, Plus, RefreshCw, Chrome } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { initiateGoogleAuth, syncCalendars, disconnectGoogle } from '@/lib/actions'
import type { Event, Calendar } from '@/types/database'

interface CalendarViewProps {
  initialEvents: Event[]
  initialCalendars: Calendar[]
  isGoogleConnected: boolean
}

export function CalendarView({ 
  initialEvents, 
  initialCalendars, 
  isGoogleConnected: initialGoogleConnected 
}: CalendarViewProps) {
  const [events, setEvents] = useState<Event[]>(initialEvents)
  const [calendars, setCalendars] = useState<Calendar[]>(initialCalendars)
  const [isGoogleConnected, setIsGoogleConnected] = useState(initialGoogleConnected)
  const [isLoading, setIsLoading] = useState(false)

  const supabase = createClient()

  useEffect(() => {
    // Subscribe to real-time changes
    const channel = supabase
      .channel('calendar_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'events' },
        () => {
          fetchEvents()
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'calendars' },
        () => {
          fetchCalendars()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  const fetchEvents = async () => {
    const { data } = await supabase
      .from('events')
      .select(`
        *,
        calendar:calendars(*)
      `)
      .order('start_time', { ascending: true })

    if (data) setEvents(data as Event[])
  }

  const fetchCalendars = async () => {
    const { data } = await supabase
      .from('calendars')
      .select('*')
      .order('summary', { ascending: true })

    if (data) setCalendars(data)
  }

  const handleGoogleConnect = async () => {
    setIsLoading(true)
    try {
      await initiateGoogleAuth()
    } catch (error) {
      console.error('Error connecting to Google:', error)
    }
    setIsLoading(false)
  }

  const handleGoogleSync = async () => {
    setIsLoading(true)
    try {
      await syncCalendars()
      await fetchCalendars()
      await fetchEvents()
    } catch (error) {
      console.error('Error syncing calendars:', error)
    }
    setIsLoading(false)
  }

  const handleGoogleDisconnect = async () => {
    setIsLoading(true)
    try {
      await disconnectGoogle()
      setIsGoogleConnected(false)
      await fetchCalendars()
      await fetchEvents()
    } catch (error) {
      console.error('Error disconnecting from Google:', error)
    }
    setIsLoading(false)
  }

  const enabledCalendars = calendars.filter(cal => cal.primary_calendar || isGoogleConnected)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-6 w-6" />
          <h1 className="text-2xl font-bold">Calendar</h1>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {isGoogleConnected ? (
            <>
              <Button onClick={handleGoogleSync} disabled={isLoading} variant="outline">
                <RefreshCw className="h-4 w-4 mr-2" />
                Sync Google
              </Button>
              <Button onClick={handleGoogleDisconnect} disabled={isLoading} variant="outline">
                <Chrome className="h-4 w-4 mr-2" />
                Disconnect
              </Button>
            </>
          ) : (
            <Button onClick={handleGoogleConnect} disabled={isLoading}>
              <Chrome className="h-4 w-4 mr-2" />
              Connect Google Calendar
            </Button>
          )}
          
          <Button onClick={() => window.alert('Event creation coming soon...')}>
            <Plus className="h-4 w-4 mr-2" />
            New Event
          </Button>
        </div>
      </div>

      {/* Google Connection Status */}
      {isGoogleConnected && (
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                <Chrome className="h-3 w-3 mr-1" />
                Google Calendar Connected
              </Badge>
              <span className="text-sm text-muted-foreground">
                Events are synced with your Google Calendar
              </span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Calendars Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Active Calendars</CardTitle>
          <CardDescription>
            {enabledCalendars.length} calendar{enabledCalendars.length !== 1 ? 's' : ''} enabled
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {enabledCalendars.map((calendar) => (
              <Badge key={calendar.id} variant="outline" className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                {calendar.summary}
                {calendar.primary_calendar && (
                  <span className="ml-1 text-xs">(Primary)</span>
                )}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Simple Events List */}
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Events</CardTitle>
          <CardDescription>
            Your scheduled events
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {events.length === 0 ? (
              <p className="text-muted-foreground">No events scheduled</p>
            ) : (
              events.slice(0, 10).map((event) => (
                <div 
                  key={event.id} 
                  className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-muted/50"
                  onClick={() => console.log('Event clicked:', event)}
                >
                  <div>
                    <h4 className="font-medium">{event.summary}</h4>
                    <p className="text-sm text-muted-foreground">
                      {new Date(event.start_time).toLocaleDateString()} at{' '}
                      {new Date(event.start_time).toLocaleTimeString()}
                    </p>
                  </div>
                  <Badge variant="outline">
                    {event.calendar?.summary || 'Unknown Calendar'}
                  </Badge>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}