import { NextRequest, NextResponse } from 'next/server'
import { handleGoogleCallback } from '@/lib/actions'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get('code')
  const error = searchParams.get('error')

  if (error) {
    console.error('Google OAuth error:', error)
    return NextResponse.redirect(new URL('/calendar?error=oauth_error', request.url))
  }

  if (!code) {
    return NextResponse.redirect(new URL('/calendar?error=missing_code', request.url))
  }

  try {
    await handleGoogleCallback(code)
    return NextResponse.redirect(new URL('/calendar?connected=true', request.url))
  } catch (error) {
    console.error('Error in Google OAuth callback:', error)
    return NextResponse.redirect(new URL('/calendar?error=callback_error', request.url))
  }
}