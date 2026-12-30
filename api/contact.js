const BUSINESS_EMAIL = 'Brownpanda7099@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'METHOD_NOT_ALLOWED', message: 'Method not allowed.' });
  }

  const { name, email, phone, subject, message } = req.body || {};
  const cleanName = String(name || '').trim();
  const cleanEmail = String(email || '').trim();
  const cleanPhone = String(phone || '').trim();
  const cleanSubject = String(subject || 'Customer Enquiry').trim();
  const cleanMessage = String(message || '').trim();

  if (!cleanName || !cleanEmail || !cleanMessage) {
    return res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: 'Name, email, and message are required.',
    });
  }

  if (!EMAIL_REGEX.test(cleanEmail)) {
    return res.status(400).json({
      error: 'INVALID_EMAIL',
      message: 'Please provide a valid email address.',
    });
  }

  const resendKey = process.env.RESEND_API_KEY;
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

  try {
    if (resendKey) {
      const fromEmail = process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev';
      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [BUSINESS_EMAIL],
          reply_to: cleanEmail,
          subject: `[Brown Panda Enquiry] ${cleanSubject} — ${cleanName}`,
          text: `Name: ${cleanName}\nEmail: ${cleanEmail}\nPhone: ${cleanPhone || 'N/A'}\n\nMessage:\n${cleanMessage}`,
        }),
      });
      if (!resp.ok) {
        const errBody = await resp.text();
        return res.status(502).json({
          error: 'EMAIL_SEND_FAILED',
          message: `Email provider error: ${errBody}`,
        });
      }
      return res.status(200).json({ sent: true });
    }

    if (webhookUrl) {
      const resp = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          subject: cleanSubject,
          message: cleanMessage,
          to: BUSINESS_EMAIL,
        }),
      });
      if (!resp.ok) {
        return res.status(502).json({ error: 'WEBHOOK_FAILED', message: 'Enquiry delivery failed.' });
      }
      return res.status(200).json({ sent: true });
    }

    return res.status(503).json({
      error: 'EMAIL_SERVICE_NOT_CONFIGURED',
      message:
        'Automated email delivery (RESEND_API_KEY or CONTACT_WEBHOOK_URL) is not configured on the server yet.',
    });
  } catch (err) {
    return res.status(500).json({
      error: 'SERVER_ERROR',
      message: err?.message || 'Unexpected error sending enquiry.',
    });
  }
}
