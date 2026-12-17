// functions/api/check.js

export default {
  async fetch(request, env, ctx) {
    // Cloudflare Pages Functions usa request.url customers
    const url = new URL(request.url);
    
    // Crear respuesta con el contenido JSON
    const response = {
      success: false,
      message: "Backend default de Cloudflare funcionando",
      debug: {
        method: request.method,
        pathname: url.pathname,
        hasBody: request.body !== null,
        timestamp: new Date().toISOString()
      }
    };

    // Para debuggear: recibir el body si se envía
    try {
      if (request.method === 'POST') {
        const body = await request.json();
        response.receivedBody = body;
      }
    } catch (e) {
      response.error = "Error parsing JSON body: " + e.message;
    }

    // Retornar siempre JSON con Content-Type correcto
    return new Response(JSON.stringify(response, null, 2), {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    });
  }
};
