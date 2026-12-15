// Lee las issues con las etiquetas «sugerencia» y «aprobada» y escribe sugerencias.csv
const fs = require('fs');
const repo = process.env.REPO, token = process.env.GITHUB_TOKEN;
function campo(body, nombre) {
  const re = new RegExp('###\\s*' + nombre + '\\s*\\n+([\\s\\S]*?)(?=\\n###\\s|$)');
  const m = (body || '').match(re); if (!m) return '';
  const v = m[1].trim(); return v === '_No response_' ? '' : v;
}
function csv(v) { v = String(v == null ? '' : v).replace(/\r/g, ''); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
(async () => {
  let out = [], page = 1;
  while (true) {
    const r = await fetch(`https://api.github.com/repos/${repo}/issues?labels=sugerencia,aprobada&state=all&per_page=100&page=${page}`,
      { headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' } });
    if (!r.ok) throw new Error('GitHub API ' + r.status + ' ' + await r.text());
    const l = await r.json(); if (!l.length) break;
    out = out.concat(l.filter(i => !i.pull_request)); if (l.length < 100) break; page++;
  }
  out.sort((a, b) => a.number - b.number);
  const filas = [['numero', 'fecha', 'estado', 'guia', 'pagina', 'url', 'tipo', 'texto', 'enlace']];
  for (const i of out) {
    filas.push([i.number, i.created_at.slice(0, 10), i.state === 'closed' ? 'hecha' : 'pendiente',
      campo(i.body, 'Guía'), campo(i.body, 'Página'), campo(i.body, 'Dirección de la página'),
      campo(i.body, 'Tipo'), campo(i.body, 'Sugerencia').slice(0, 1500), i.html_url]);
  }
  fs.writeFileSync('sugerencias.csv', filas.map(f => f.map(csv).join(',')).join('\n') + '\n');
  console.log('Sugerencias aprobadas:', out.length);
})().catch(e => { console.error(e); process.exit(1); });
