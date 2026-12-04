// Dit is de "keuken" van de website.
// Bestanden zoals index.html worden automatisch door Cloudflare geserveerd.
// Deze code draait alleen voor adressen die geen bestand zijn, zoals /api/...

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Testroute: laat zien dat de backend werkt
    if (url.pathname === '/api/health') {
      return Response.json({
        ok: true,
        service: 'the-gentlemens-club',
        time: new Date().toISOString()
      });
    }

    // Andere /api/-adressen bestaan nog niet
    if (url.pathname.startsWith('/api/')) {
      return Response.json({ error: 'Niet gevonden' }, { status: 404 });
    }

    return new Response('Pagina niet gevonden', { status: 404 });
  }
};