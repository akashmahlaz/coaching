import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'

export const runtime = 'nodejs'

// Test Zoom API connectivity
export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    
    if (!session?.user || session.user.role !== 'COACH') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    console.log('Testing Zoom API connectivity...');

    // Test basic network connectivity to Zoom
    try {
      const testResponse = await fetch('https://zoom.us', {
        method: 'HEAD',
        signal: AbortSignal.timeout(15000), // 15 second timeout for slow networks
      });
      
      console.log('Basic Zoom connectivity test:', testResponse.ok ? 'SUCCESS' : 'FAILED');
    } catch (connectError: any) {
      console.error('Basic connectivity test failed:', connectError.message);
      return NextResponse.json({
        success: false,
        error: 'Cannot reach Zoom servers',
        details: connectError.message,
        suggestions: [
          'Check your internet connection',
          'Verify firewall settings allow HTTPS traffic to zoom.us',
          'Try again in a few minutes - Zoom servers may be temporarily unavailable'
        ]
      });
    }

    // Test Zoom API credentials
    const requiredEnvVars = {
      ZOOM_ACCOUNT_ID: !!process.env.ZOOM_ACCOUNT_ID,
      ZOOM_CLIENT_ID: !!process.env.ZOOM_CLIENT_ID, 
      ZOOM_CLIENT_SECRET: !!process.env.ZOOM_CLIENT_SECRET,
    };

    const missingVars = Object.entries(requiredEnvVars)
      .filter(([key, value]) => !value)
      .map(([key]) => key);

    if (missingVars.length > 0) {
      return NextResponse.json({
        success: false,
        error: 'Missing Zoom API credentials',
        missingVariables: missingVars,
        suggestions: [
          'Add missing environment variables to your .env.local file',
          'Restart your development server after adding variables',
          'Verify credentials are correct in your Zoom App Marketplace'
        ]
      });
    }

    // Test OAuth token generation
    try {
      const tokenUrl = 'https://zoom.us/oauth/token';
      const credentials = Buffer.from(`${process.env.ZOOM_CLIENT_ID}:${process.env.ZOOM_CLIENT_SECRET}`).toString('base64');
      
      const tokenResponse = await fetch(tokenUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${credentials}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          grant_type: 'account_credentials',
          account_id: process.env.ZOOM_ACCOUNT_ID!,
        }),
        signal: AbortSignal.timeout(30000), // 30 second timeout for slow networks
      });

      if (!tokenResponse.ok) {
        const errorText = await tokenResponse.text();
        return NextResponse.json({
          success: false,
          error: 'Failed to authenticate with Zoom API',
          status: tokenResponse.status,
          details: errorText,
          suggestions: [
            'Verify your Zoom App credentials are correct',
            'Check that your Zoom App is activated',
            'Ensure your account has API access permissions'
          ]
        });
      }

      const tokenData = await tokenResponse.json();
      
      return NextResponse.json({
        success: true,
        message: 'Zoom API connectivity test passed',
        details: {
          networkConnectivity: 'OK',
          credentials: 'OK',
          tokenGeneration: 'OK',
          accountId: process.env.ZOOM_ACCOUNT_ID?.substring(0, 8) + '...',
        }
      });

    } catch (authError: any) {
      console.error('Zoom authentication test failed:', authError);
      return NextResponse.json({
        success: false,
        error: 'Zoom authentication failed',
        details: authError.message,
        suggestions: [
          'Check your Zoom API credentials',
          'Verify network connectivity',
          'Try again - this may be a temporary network issue'
        ]
      });
    }

  } catch (error: any) {
    console.error('Zoom test error:', error);
    return NextResponse.json({
      success: false,
      error: 'Zoom API test failed',
      details: error.message
    }, { status: 500 });
  }
}
