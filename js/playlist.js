import { db, fs, $, el, botao, agora, lerMusica, player, dataBR } from './nos-core.js';
$('pl-form').onsubmit = async e => {
  e.preventDefault();
  const m = lerMusica($('pl-url').value), st = $('pl-st'), b = e.submitter;
  if (!m) { st.textContent = 'Use um link do Spotify, do Deezer ou do YouTube (começando com https).'; return; }
  const nome = $('pl-nome').value.trim(); if (!nome) return;
  b.disabled = true; st.textContent = 'Adicionando…';
  try {
    await fs.addDoc(fs.collection(db, 'playlist'), { url: m.url, nome, recado: $('pl-recado').value.trim(), quem: 'ela', criadoEm: agora() });
    e.target.reset(); st.textContent = 'Entrou na nossa playlist 🎶';
  } catch (x) { console.error(x); st.textContent = 'Não consegui adicionar.'; }
  b.disabled = false;
};
fs.onSnapshot(fs.query(fs.collection(db, 'playlist'), fs.orderBy('criadoEm', 'desc'), fs.limit(100)), snap => {
  const lista = $('pl-lista');
  lista.replaceChildren(...snap.docs.map(d => {
    const x = d.data(), m = lerMusica(x.url), c = el('div', 'nv-card');
    const quando = x.criadoEm ? dataBR(x.criadoEm.toDate()) : 'agora';
    c.append(el('p', 'nv-mini', (x.quem === 'ele' ? 'Thiago' : 'Sandy') + ' · ' + quando), el('h3', null, x.nome));
    if (x.recado) c.append(el('p', null, '“' + x.recado + '”'));
    if (m) {
      const tocar = botao('nv-link', '▶ ouvir aqui', () => { tocar.replaceWith(player(m)); });
      const a = el('a', 'nv-link', 'abrir no ' + m.servico + ' ↗'); a.href = m.url; a.target = '_blank'; a.rel = 'noopener';
      if (m.embed) c.append(tocar);
      c.append(a);
    }
    return c;
  }));
  if (snap.empty) lista.append(el('p', 'nv-mini', 'Ainda sem músicas. Que tal a primeira?'));
}, e => { console.error(e); $('pl-st').textContent = 'Não consegui carregar a lista.'; });
