/**
 * Neighborhood "Same university": emails a 6-digit code to the user's university address.
 * The app then confirms it with the RPC confirm_university_code(code).
 *
 * The database (start_university_verification) checks the domain against public.universities,
 * stops one university email from verifying several accounts, and stores only hashes.
 * The address itself is used once to send the mail and is never stored.
 *
 * Env: RESEND_API_KEY, NEIGHBORHOOD_MAIL_FROM (e.g. "Settle in Germany <no-reply@settleingermany.app>").
 */
import { createClient } from 'npm:@supabase/supabase-js@2';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  const url = Deno.env.get('SUPABASE_URL')!;
  const caller = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!, {
    global: { headers: { Authorization: req.headers.get('Authorization') ?? '' } },
    auth: { persistSession: false },
  });
  const { data: who } = await caller.auth.getUser();
  if (!who.user) return json({ error: 'Sign in first' }, 401);

  const { email } = (await req.json().catch(() => ({}))) as { email?: string };
  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ error: 'Enter your university email' }, 400);

  const admin = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
  const { data, error } = await admin.rpc('start_university_verification', { for_user: who.user.id, email });
  if (error) return json({ error: error.message }, 400);
  const row = (Array.isArray(data) ? data[0] : data) as { code: string; university_name: string } | undefined;
  if (!row) return json({ error: 'Could not start the check' }, 500);

  const key = Deno.env.get('RESEND_API_KEY');
  if (!key) return json({ error: 'University email is not set up yet' }, 503);
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: Deno.env.get('NEIGHBORHOOD_MAIL_FROM') ?? 'Settle in Germany <no-reply@settleingermany.app>',
      to: [email.trim()],
      subject: `Your code: ${row.code}`,
      text: `Your Settle in Germany code for ${row.university_name} is ${row.code}. It works for 15 minutes.\n\nIf you didn't ask for it, ignore this email.`,
    }),
  });
  if (!res.ok) return json({ error: 'The email could not be sent. Try again later.' }, 502);
  return json({ ok: true, university: row.university_name });
});
