import type { APIRoute } from 'astro';

// Endpoint eseguito server-side a runtime (non prerenderizzato).
export const prerender = false;

/**
 * Endpoint placeholder per la raccolta lead dal form demo.
 *
 * TODO: collegare un servizio reale, ad esempio:
 *  - Supabase:  await supabase.from('leads').insert(payload)
 *    (creare client con SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY da import.meta.env)
 *  - Klaviyo:   POST https://a.klaviyo.com/api/profiles/ con KLAVIYO_PRIVATE_KEY
 *  - In alternativa: notifica Slack/email al team commerciale.
 */
export const POST: APIRoute = async ({ request }) => {
  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'JSON non valido' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const required = ['nome', 'email', 'azienda', 'agenti', 'settore'];
  const missing = required.filter(
    (key) => typeof payload[key] !== 'string' || (payload[key] as string).trim() === ''
  );
  if (missing.length > 0) {
    return new Response(
      JSON.stringify({ ok: false, error: `Campi mancanti: ${missing.join(', ')}` }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  // Per ora il lead viene solo loggato lato server.
  console.log('[lead] Nuova richiesta demo:', payload);

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
