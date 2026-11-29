import { db, fs, $, el, agora, dataBR } from './nos-core.js';
let ideias = [], girando = false;
$('ro-form').onsubmit = async e => {
  e.preventDefault();
  const texto = $('ro-nova').value.trim(); if (!texto) return;
  try { e.target.reset(); await fs.addDoc(fs.collection(db, 'ideias'), { texto, feito: false, feitoEm: null, criadoEm: agora() }); $('ro-st').textContent = 'Entrou na lista.'; }
  catch (x) { console.error(x); $('ro-st').textContent = 'Não consegui salvar.'; }
};
$('ro-girar').onclick = () => {
  if (girando) return;
  const livres = ideias.filter(i => !i.feito);
  if (!livres.length) { $('ro-tela').textContent = 'Coloquem ideias novas na lista 💡'; return; }
  const sorteada = livres[Math.floor(Math.random() * livres.length)];
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { $('ro-tela').textContent = '🎉 ' + sorteada.texto; return; }
  girando = true; let n = 0;
  (function passo() {
    if (n++ < 22) { $('ro-tela').textContent = livres[n % livres.length].texto; setTimeout(passo, 60 + n * n * .6); }
    else { $('ro-tela').textContent = '🎉 ' + sorteada.texto; girando = false; navigator.vibrate && navigator.vibrate(60); }
  })();
};
fs.onSnapshot(fs.query(fs.collection(db, 'ideias'), fs.orderBy('criadoEm', 'asc')), snap => {
  ideias = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  $('ro-cont').textContent = `${ideias.filter(i => i.feito).length} de ${ideias.length} já vividas`;
  $('ro-lista').replaceChildren(...ideias.map(i => {
    const l = el('label', 'nv-ideia' + (i.feito ? ' feito' : '')), c = el('input'); c.type = 'checkbox'; c.checked = !!i.feito;
    c.onchange = () => fs.updateDoc(fs.doc(db, 'ideias', i.id), { feito: c.checked, feitoEm: c.checked ? agora() : null }).catch(x => { console.error(x); c.checked = !c.checked; });
    l.append(c, el('span', null, i.texto)); if (i.feito && i.feitoEm) l.append(el('small', 'nv-mini', dataBR(i.feitoEm.toDate(), { day: '2-digit', month: '2-digit' })));
    return l;
  }));
}, e => { console.error(e); $('ro-st').textContent = 'Não consegui carregar a lista.'; });
