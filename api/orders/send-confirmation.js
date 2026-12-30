const BUSINESS_EMAIL = 'Brownpanda7099@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'METHOD_NOT_ALLOWED', message: 'Method not allowed.' });
  }

  const order = req.body?.order;
  if (!order?.orderNumber || !order?.customer?.email || !Array.isArray(order?.items)) {
    return res.status(400).json({
      sent: false,
      error: 'VALIDATION_ERROR',
      message: 'Incomplete order confirmation payload.',
    });
  }

  if (!EMAIL_REGEX.test(String(order.customer.email).trim())) {
    return res.status(400).json({
      sent: false,
      error: 'INVALID_EMAIL',
      message: 'Invalid customer email address.',
    });
  }

  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) {
    return res.status(503).json({
      sent: false,
      error: 'EMAIL_SERVICE_NOT_CONFIGURED',
      message: 'Order confirmation email service (RESEND_API_KEY) is not configured on the server yet.',
    });
  }

  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev';
  const itemLines = order.items
    .map(
      (item, idx) =>
        `${idx + 1}. ${item.name}${item.size ? ` (Size: ${item.size})` : ''} × ${item.quantity} — ${item.price}`
    )
    .join('\n');

  const bodyText = [
    `Order Number: ${order.orderNumber}`,
    `Status: ${order.statusLabel}`,
    `Payment Method: ${order.paymentMethodLabel}`,
    order.paymentId ? `Payment ID: ${order.paymentId}` : null,
    '',
    'Customer Details:',
    `Name: ${order.customer.name}`,
    `Phone: ${order.customer.phone}`,
    `Email: ${order.customer.email}`,
    `Address: ${order.customer.address}, ${order.customer.city}, ${order.customer.state} - ${order.customer.pincode}`,
    '',
    'Items:',
    itemLines,
    '',
    `Subtotal: ₹${Number(order.subtotal || 0).toLocaleString('en-IN')}`,
    'Shipping: Free',
    `Total: ₹${Number(order.total || 0).toLocaleString('en-IN')}`,
  ]
    .filter((line) => line !== null)
    .join('\n');

  try {
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [BUSINESS_EMAIL, String(order.customer.email).trim()],
        subject: `[Brown Panda] Order ${order.orderNumber} — ${order.statusLabel}`,
        text: bodyText,
      }),
    });

    if (!resp.ok) {
      const errBody = await resp.text();
      return res.status(502).json({
        sent: false,
        error: 'EMAIL_SEND_FAILED',
        message: `Email provider error: ${errBody}`,
      });
    }

    return res.status(200).json({ sent: true });
  } catch (err) {
    return res.status(500).json({
      sent: false,
      error: 'SERVER_ERROR',
      message: err?.message || 'Unexpected error sending order confirmation email.',
    });
  }
}
