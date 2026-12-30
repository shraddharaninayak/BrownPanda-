export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'METHOD_NOT_ALLOWED', message: 'Method not allowed.' });
  }

  const keyId = process.env.RAZORPAY_KEY_ID || process.env.VITE_RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    return res.status(503).json({
      error: 'RAZORPAY_NOT_CONFIGURED',
      message:
        'Online payment gateway credentials (RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET) are not configured on the server yet.',
    });
  }

  try {
    const { amountInRupees, receipt, notes } = req.body || {};
    const parsedRupees = Number(amountInRupees);
    const amount = Math.round(parsedRupees * 100);
    if (!Number.isFinite(parsedRupees) || parsedRupees <= 0 || amount < 100) {
      return res.status(400).json({ error: 'INVALID_AMOUNT', message: 'Invalid order amount.' });
    }

    const cleanReceipt = String(receipt || `bp_${Date.now()}`)
      .replace(/[^a-zA-Z0-9_-]/g, '')
      .slice(0, 40);

    const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
    const response = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount,
        currency: 'INR',
        receipt: cleanReceipt,
        payment_capture: 1,
        notes: typeof notes === 'object' && notes !== null ? notes : {},
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({
        error: 'RAZORPAY_ORDER_FAILED',
        message: data?.error?.description || 'Unable to create Razorpay order.',
      });
    }

    return res.status(200).json({
      keyId,
      orderId: data.id,
      amount: data.amount,
      currency: data.currency,
      receipt: data.receipt,
    });
  } catch (err) {
    return res.status(500).json({
      error: 'SERVER_ERROR',
      message: err?.message || 'Unexpected error creating payment order.',
    });
  }
}
