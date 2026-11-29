import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      service,
      serviceId,
      priceInr,
      priceUsd,
      currency,
      name,
      email,
      phone,
      preferredDate,
      preferredTime,
      message,
    } = body;

    if (!name || !email || !service) {
      return NextResponse.json(
        { error: 'Missing required fields: name, email, service' },
        { status: 400 }
      );
    }

    // In production, this would save to a database and send confirmation emails.
    // For now, we acknowledge the booking.
    const bookingRef = `TS-${Date.now().toString(36).toUpperCase()}`;

    console.log('Consultation Booking Received:', {
      bookingRef,
      service,
      serviceId,
      price: currency === 'inr' ? priceInr : priceUsd,
      currency,
      name,
      email,
      phone,
      preferredDate,
      preferredTime,
      message,
    });

    return NextResponse.json({
      success: true,
      bookingRef,
      service,
      price: currency === 'inr' ? priceInr : priceUsd,
      currency,
      message: 'Consultation booked successfully. We will confirm via email within 24 hours.',
    });
  } catch (err: any) {
    console.error('Consultation booking error:', err);
    return NextResponse.json(
      { error: err.message || 'Booking failed' },
      { status: 500 }
    );
  }
}
