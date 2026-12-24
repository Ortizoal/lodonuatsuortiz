export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  const reference = req.query.reference;
  if (!reference) return res.status(400).json({ error: 'Reference is required' });
  const response = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, { headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` } });
  const data = await response.json();
  if (!response.ok || !data.status) return res.status(502).json({ error: data.message || 'Paystack verification failed' });
  return res.status(200).json({ status: data.data.status, reference: data.data.reference, amount: data.data.amount, currency: data.data.currency });
}
