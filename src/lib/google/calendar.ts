import { google } from 'googleapis'

export class GoogleCalendarService {
  private oauth2Client: InstanceType<typeof google.auth.OAuth2>

  constructor(accessToken: string, refreshToken: string) {
    this.oauth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
      process.env.GOOGLE_REDIRECT_URI
    )
    
    this.oauth2Client.setCredentials({
      access_token: accessToken,
      refresh_token: refreshToken,
    })
  }

  async listCalendars() {
    const calendar = google.calendar({ version: 'v3', auth: this.oauth2Client })
    return calendar.calendarList.list()
  }

  async listEvents(calendarId: string, syncToken?: string) {
    const calendar = google.calendar({ version: 'v3', auth: this.oauth2Client })
    return calendar.events.list({
      calendarId,
      syncToken,
      maxResults: 250,
      singleEvents: true,
      orderBy: 'startTime',
    })
  }

  async getEvent(calendarId: string, eventId: string) {
    const calendar = google.calendar({ version: 'v3', auth: this.oauth2Client })
    return calendar.events.get({
      calendarId,
      eventId,
    })
  }

  async createEvent(calendarId: string, eventData: Record<string, unknown>) {
    const calendar = google.calendar({ version: 'v3', auth: this.oauth2Client })
    return calendar.events.insert({
      calendarId,
      requestBody: eventData,
    })
  }

  async updateEvent(calendarId: string, eventId: string, eventData: Record<string, unknown>) {
    const calendar = google.calendar({ version: 'v3', auth: this.oauth2Client })
    return calendar.events.update({
      calendarId,
      eventId,
      requestBody: eventData,
    })
  }

  async deleteEvent(calendarId: string, eventId: string) {
    const calendar = google.calendar({ version: 'v3', auth: this.oauth2Client })
    return calendar.events.delete({
      calendarId,
      eventId,
    })
  }

  async createWatch(
    calendarId: string,
    webhookUrl: string
  ): Promise<{ data: Record<string, unknown> }> {
    const calendar = google.calendar({ version: 'v3', auth: this.oauth2Client })
    const request = {
      id: `watch-${Date.now()}`,
      type: 'web_hook',
      address: webhookUrl,
    }

    const response = await calendar.events.watch({
      calendarId,
      requestBody: request,
    })

    return { data: response.data as Record<string, unknown> }
  }

  async createCalendar(
    calendarData: Record<string, unknown>
  ): Promise<{ data: Record<string, unknown> }> {
    const calendar = google.calendar({ version: 'v3', auth: this.oauth2Client })
    const response = await calendar.calendars.insert({
      requestBody: calendarData,
    })

    return { data: response.data as Record<string, unknown> }
  }

  async stopWatch(channelId: string, resourceId: string) {
    const calendar = google.calendar({ version: 'v3', auth: this.oauth2Client })
    return calendar.channels.stop({
      requestBody: {
        id: channelId,
        resourceId: resourceId,
      },
    })
  }
}