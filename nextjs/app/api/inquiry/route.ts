import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, email, service, travelMonth, travelers, message, attribution } = body;

    if (!name || !phone) {
      return NextResponse.json(
        { error: 'Full name and WhatsApp / phone number are required.' },
        { status: 400 }
      );
    }

    const sourceLabel = attribution?.source ? String(attribution.source) : 'Direct';
    const summary = [
      'Namaste Overseas Travel Assistance Nepal!',
      `Name: ${String(name)}`,
      `Phone: ${String(phone)}`,
      `Email: ${String(email || 'N/A')}`,
      `Package: ${String(service || 'General Expedition')}`,
      `Travel Window: ${String(travelMonth || 'Flexible')}`,
      `Travelers: ${String(travelers || '1')}`,
      `Message: ${String(message || 'Please share complete itinerary and tariff details.')}`,
      `[Source: ${sourceLabel}]`,
    ].join('\n');

    const whatsappUrl = `https://wa.me/9157655752?text=${encodeURIComponent(summary)}`;

    return NextResponse.json({
      success: true,
      message: 'Inquiry received successfully. Our expedition desk will reply shortly.',
      attribution: attribution || null,
      whatsappUrl,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
