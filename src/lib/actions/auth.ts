'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { google } from 'googleapis'

// Helper para criptografar tokens (implementação básica)
function encryptToken(token: string): string {
  // TODO: Implementar criptografia real usando pgcrypto
  return token
}

export async function initiateGoogleAuth() {
  const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
  )

  const scopes = [
    'https://www.googleapis.com/auth/calendar',
    'https://www.googleapis.com/auth/userinfo.email',
  ]

  const authUrl = oauth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: scopes,
    prompt: 'consent',
  })

  redirect(authUrl)
}

export async function handleGoogleCallback(code: string) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
  )

  try {
    // Exchange authorization code for tokens
    const { tokens } = await oauth2Client.getToken(code)
    
    if (!tokens.access_token || !tokens.refresh_token) {
      throw new Error('Failed to obtain tokens')
    }

    // Get Google user info
    oauth2Client.setCredentials(tokens)
    const oauth2 = google.oauth2({ version: 'v2', auth: oauth2Client })
    const userInfoResponse = await oauth2.userinfo.get()
    const googleUserId = userInfoResponse.data.id

    if (!googleUserId) {
      throw new Error('Failed to get Google user ID')
    }

    // Store credentials in database
    const credentialsData = {
      user_id: user.id,
      google_user_id: googleUserId,
      encrypted_access_token: encryptToken(tokens.access_token),
      encrypted_refresh_token: encryptToken(tokens.refresh_token),
      token_expiry: tokens.expiry_date ? new Date(tokens.expiry_date).toISOString() : undefined,
      scope: 'https://www.googleapis.com/auth/calendar',
    }

    // Check if credentials already exist
    const { data: existing } = await supabase
      .from('google_credentials')
      .select('id')
      .eq('user_id', user.id)
      .single()

    if (existing) {
      // Update existing credentials
      await supabase
        .from('google_credentials')
        .update({
          encrypted_access_token: credentialsData.encrypted_access_token,
          encrypted_refresh_token: credentialsData.encrypted_refresh_token,
          token_expiry: credentialsData.token_expiry,
          updated_at: new Date().toISOString(),
        })
        .eq('id', existing.id)
    } else {
      // Insert new credentials
      await supabase
        .from('google_credentials')
        .insert(credentialsData)
    }

    revalidatePath('/calendar')
    redirect('/calendar?connected=true')
  } catch (error) {
    console.error('Error handling Google callback:', error)
    redirect('/calendar?error=auth_failed')
  }
}

export async function disconnectGoogle() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  // Delete Google credentials
  await supabase
    .from('google_credentials')
    .delete()
    .eq('user_id', user.id)

  // Remove Google calendar associations
  await supabase
    .from('calendars')
    .update({ google_calendar_id: null })
    .eq('user_id', user.id)
    .not('google_calendar_id', 'is', null)

  // Remove Google event associations
  await supabase
    .from('events')
    .update({ google_event_id: null })
    .eq('user_id', user.id)
    .not('google_event_id', 'is', null)

  revalidatePath('/calendar')
}