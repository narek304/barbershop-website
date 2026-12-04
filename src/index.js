// De "keuken" van de website.
// Bestanden zoals index.html worden automatisch door Cloudflare geserveerd.
// Deze code draait voor adressen die geen bestand zijn, zoals /api/...

function jsonResponse(data, status = 200) {
  return Response.json(data, {
    status,
    headers: { 'Cache-Control': 'no-store' }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    try {
      // Testroute: werkt de backend?
      if (url.pathname === '/api/health') {
        return jsonResponse({
          ok: true,
          service: 'the-gentlemens-club',
          time: new Date().toISOString()
        });
      }

      // Testroute: lees de behandelingen uit de database
      if (url.pathname === '/api/treatments' && request.method === 'GET') {
        const { results } = await env.DB
          .prepare(
            'SELECT id, name, description, duration_min, price_cents ' +
            'FROM treatments WHERE active = 1 ORDER BY sort_order'
          )
          .all();
        return jsonResponse({ treatments: results });
      }

      if (url.pathname.startsWith('/api/')) {
        return jsonResponse({ error: 'Niet gevonden' }, 404);
      }

      return new Response('Pagina niet gevonden', { status: 404 });
    } catch (error) {
      // Details alleen in het logboek, nooit naar de bezoeker
      console.error('Serverfout:', error);
      return jsonResponse({ error: 'Er ging iets mis. Probeer het later opnieuw.' }, 500);
    }
  }
};