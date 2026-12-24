export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { email, amount, projectType } = req.body || {};
  const numericAmount = Number(amount);
  if (!email || !Number.isFinite(numericAmount) || numericAmount < 1) {
    return res.status(400).json({ error: 'Valid email and amount are required' });
  }
  const response = await fetch('https://api.paystack.co/transaction/initialize', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, amount: Math.round(numericAmount * 100), currency: 'GHS', metadata: { projectType: projectType || 'Website project' }, callback_url: `${req.headers.origin || ''}/?payment=complete` })
  });
  const data = await response.json();
  if (!response.ok || !data.status) return res.status(502).json({ error: data.message || 'Paystack initialization failed' });
  return res.status(200).json({ authorization_url: data.data.authorization_url, reference: data.data.reference });
}
