import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const API_KEY = process.env.HUBSPOT_API_KEY;

    if (!API_KEY) {
      return NextResponse.json({ success: false, error: 'HubSpot API Key not configured' }, { status: 500 });
    }

    // Example simple HubSpot lead creation
    // In a real app, you'd use the HubSpot SDK or their specific CRM API endpoints
    const hubspotResponse = await fetch('https://api.hubapi.com/crm/v3/objects/contacts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        properties: {
          firstname: body.name?.split(' ')[0] || '',
          lastname: body.name?.split(' ').slice(1).join(' ') || '',
          email: body.email || `${body.name?.toLowerCase().replace(/\s/g, '.')}@example.com`,
          company: body.company || '',
          jobtitle: body.role || '',
          hs_lead_status: 'NEW',
        }
      }),
    });

    if (!hubspotResponse.ok) {
      const errorData = await hubspotResponse.json();
      throw new Error(errorData.message || 'HubSpot API Error');
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
