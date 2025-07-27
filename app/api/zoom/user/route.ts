import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { zoomAPI } from '@/lib/zoom'

export const runtime = 'nodejs'

export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await zoomAPI.getUser()
    return NextResponse.json(user)
  } catch (error: any) {
    console.error('Zoom user error:', error)
    return NextResponse.json(
      { error: 'Failed to get user info', details: error.message },
      { status: 500 }
    )
  }
}
