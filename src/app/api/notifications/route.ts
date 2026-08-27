import { NextRequest, NextResponse } from 'next/server';
import { sendBookingConfirmation } from '@/lib/notifications';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { appointmentData } = body;

    if (!appointmentData) {
      return NextResponse.json(
        { success: false, error: 'Appointment data is required' },
        { status: 400 }
      );
    }

    const result = await sendBookingConfirmation(appointmentData);

    return NextResponse.json({
      success: result.success,
      results: result.results,
    });
  } catch (error) {
    console.error('Error sending notifications:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to send notifications' },
      { status: 500 }
    );
  }
}