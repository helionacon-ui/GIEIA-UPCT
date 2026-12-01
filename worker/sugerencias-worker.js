// Cloudflare Worker: recibe sugerencias de las guías (sin cuenta) y las crea como issue en GIEIA-UPCT.
// Despliegue automático desde GitHub (Workers Builds).
// Secreto necesario (Settings → Variables → Secret): GITHUB_TOKEN = token fine-grained con
// acceso SOLO al repo helionacon-ui/GIEIA-UPCT y permiso «Issues: Read and write».
const REPO = 'helionacon-ui/GIEIA-UPCT';
const ORIGEN = 'https://helionacon-ui.github.io';
const MAX = 1500;

function cors(extra) {
  return Object.assign({ 'Access-Control-Allow-Origin': ORIGEN, 'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type', 'Content-Type': 'application/json; charset=utf-8' }, extra || {});
}
function resp(obj, status) { return new Response(JSON.stringify(obj), { status: status || 200, headers: cors() }); }
const limpia = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, n);

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors() });
    if (req.method !== 'POST') return resp({ ok: false, error: 'Solo POST' }, 405);
    if ((req.headers.get('Origin') || '') !== ORIGEN) return resp({ ok: false, error: 'Origen no permitido' }, 403);
    let d; try { d = await req.json(); } catch (e) { return resp({ ok: false, error: 'JSON no válido' }, 400); }
    if (d.web) return resp({ ok: true });                      // trampa para robots (campo oculto)
    const texto = limpia(d.texto, MAX);
    if (texto.length < 5) return resp({ ok: false, error: 'Sugerencia demasiado corta' }, 400);
    // límite sencillo: 1 envío cada 30 s por IP (caché del propio Worker)
    const ip = req.headers.get('CF-Connecting-IP') || 'x', cache = caches.default, clave = new Request('https://limite/' + ip);
    if (await cache.match(clave)) return resp({ ok: false, error: 'Espera unos segundos antes de enviar otra' }, 429);
    await cache.put(clave, new Response('1', { headers: { 'Cache-Control': 'max-age=30' } }));
    const guia = limpia(d.guia, 80), pagina = limpia(d.pagina, 120), tipo = limpia(d.tipo, 40), url = limpia(d.url, 300);
    const body = `### Sugerencia\n\n${texto}\n\n### Tipo\n\n${tipo || '_No response_'}\n\n### Guía\n\n${guia}\n\n### Página\n\n${pagina}\n\n### Dirección de la página\n\n${url}\n\n_Enviada desde la web sin cuenta de GitHub._`;
    const r = await fetch(`https://api.github.com/repos/${REPO}/issues`, {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + env.GITHUB_TOKEN, Accept: 'application/vnd.github+json', 'User-Agent': 'sugerencias-guias',
        'Content-Type': 'application/json' },
      body: JSON.stringify({ title: `Sugerencia: ${guia} · ${limpia(d.titulo, 100) || pagina}`, body, labels: ['sugerencia'] })
    });
    if (!r.ok) return resp({ ok: false, error: 'GitHub respondió ' + r.status }, 502);
    const j = await r.json();
    return resp({ ok: true, numero: j.number });
  }
};
