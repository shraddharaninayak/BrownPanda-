export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'METHOD_NOT_ALLOWED', message: 'Method not allowed.' });
  }

  const orderNumber = String(req.query?.orderNumber || '').trim().toUpperCase();
  if (!/^BP-\d{8}-\d{4}$/.test(orderNumber)) {
    return res.status(400).json({
      configured: false,
      found: false,
      error: 'INVALID_ORDER_NUMBER',
      message: 'Please provide a valid Brown Panda order number (e.g. BP-20261230-1042).',
    });
  }

  return res.status(503).json({
    configured: false,
    found: false,
    error: 'TRACKING_BACKEND_NOT_CONFIGURED',
    message:
      'Live courier tracking integration is not connected yet. Please check your local order summary or request a live tracking link via WhatsApp or email.',
  });
}
