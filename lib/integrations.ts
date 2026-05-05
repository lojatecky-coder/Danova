export async function sendLeadToMake(leadData: any) {
  const webhookUrl = process.env.NEXT_PUBLIC_MAKE_WEBHOOK_URL;
  if (!webhookUrl) {
    console.warn('Make.com Webhook URL is missing.');
    return { success: false, error: 'Webhook URL missing' };
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...leadData,
        source: 'Danova Intelligence',
        timestamp: new Date().toISOString(),
      }),
    });

    if (!response.ok) throw new Error('Failed to send to Make.com');
    return { success: true };
  } catch (error: any) {
    console.error('Make.com Integration Error:', error);
    return { success: false, error: error.message };
  }
}

export async function syncToHubSpot(leadData: any) {
  // Hubspot usually requires a server-side call because of API key security
  // We'll call a local API route that we'll create
  try {
    const response = await fetch('/api/integrations/hubspot', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(leadData),
    });

    const data = await response.json();
    return data;
  } catch (error: any) {
    console.error('HubSpot Link Error:', error);
    return { success: false, error: error.message };
  }
}
