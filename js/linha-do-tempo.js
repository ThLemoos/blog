// Linha do tempo: as fotos são comprimidas no aparelho e guardadas no Firestore (não usa Storage).
import { db, fs, $, el, botao, agora, comprimir, deISO, dataBR, hojeISO } from './nos-core.js';
$('lt-data').max = hojeISO();
$('lt-form').onsubmit = async e => {
  e.preventDefault();
  const st = $('lt-st'), b = e.submitter, arq = $('lt-arq').files[0];
  if (!arq) return;
  b.disabled = true; st.textContent = 'Preparando a foto…';
  try {
    const img = await comprimir(arq);
    st.textContent = 'Guardando…';
    await fs.addDoc(fs.collection(db, 'linha'), { img, data: $('lt-data').value, legenda: $('lt-leg').value.trim(), local: $('lt-local').value.trim(), quem: 'ela', criadoEm: agora() });
    e.target.reset(); st.textContent = 'Foto guardada 💜'; limite = Math.max(limite, 12); ligar();
  } catch (x) { console.error(x); st.textContent = 'Não consegui guardar essa foto. Tente outra (JPG ou PNG).'; }
  b.disabled = false;
};
// carrega aos poucos, das mais recentes para as antigas; na tela, em ordem de data
let limite = 12, parar = null;
const mais = botao('nv-link', 'ver fotos mais antigas', () => { limite += 12; ligar(); });
$('lt-lista').before(mais); mais.hidden = true;
function ligar() {
  parar && parar();
  parar = fs.onSnapshot(fs.query(fs.collection(db, 'linha'), fs.orderBy('data', 'desc'), fs.limit(limite)), snap => {
    mais.hidden = snap.size < limite;
    $('lt-lista').replaceChildren(...snap.docs.slice().reverse().map(d => {
      const x = d.data(), f = el('figure', 'nv-foto'), i = el('img'), c = el('figcaption', null, x.legenda);
      if (String(x.img).startsWith('data:image/jpeg;base64,')) i.src = x.img;
      i.alt = x.legenda; i.loading = 'lazy';
      c.append(el('small', null, dataBR(deISO(x.data)) + (x.local ? ' · 📍 ' + x.local : '') + ' · por ' + (x.quem === 'ele' ? 'Thiago' : 'Sandy')));
      f.append(i, c); return f;
    }));
    if (snap.empty) $('lt-lista').append(el('p', 'nv-mini', 'A primeira foto ainda está pra chegar.'));
  }, e => { console.error(e); $('lt-st').textContent = 'Não consegui carregar as fotos.'; });
}
ligar();
