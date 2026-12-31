// Entrega al navegador la URL y la clave PÚBLICA de Supabase guardadas en Vercel.
// La seguridad la dan las reglas RLS de supabase.sql. Nunca pongas aquí la clave secreta.
module.exports = (req, res) => {
  const e = process.env;
  const url = e.SUPABASE_URL || e.NEXT_PUBLIC_SUPABASE_URL || '';
  const key = e.SUPABASE_PUBLISHABLE_KEY || e.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    e.SUPABASE_ANON_KEY || e.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
  res.setHeader('Cache-Control', 'no-store');
  if (key.startsWith('sb_secret_')) return res.status(500).json({ error: 'Clave incorrecta' });
  res.status(200).json({ url, key });
};
