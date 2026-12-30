import crypto from 'node:crypto';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'METHOD_NOT_ALLOWED', message: 'Method not allowed.' });
  }

  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keySecret) {
    return res.status(503).json({
      error: 'RAZORPAY_NOT_CONFIGURED',
      message: 'RAZORPAY_KEY_SECRET is not configured on the server.',
    });
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body || {};
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({
      verified: false,
      error: 'MISSING_SIGNATURE_FIELDS',
      message: 'Incomplete payment verification payload.',
    });
  }

  const expectedSignature = crypto
    .createHmac('sha256', keySecret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  const isValid =
    expectedSignature.length === razorpay_signature.length &&
    crypto.timingSafeEqual(Buffer.from(expectedSignature), Buffer.from(razorpay_signature));

  if (!isValid) {
    return res.status(400).json({
      verified: false,
      error: 'SIGNATURE_MISMATCH',
      message: 'Payment signature verification failed.',
    });
  }

  return res.status(200).json({
    verified: true,
    orderId: razorpay_order_id,
    paymentId: razorpay_payment_id,
  });
}
