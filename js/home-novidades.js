// Página inicial: cartão do próximo encontro e botão de notificações.
import { VAPID_PUBLICA } from './conteudo.js';
import { db, fs, $, el, agora, hojeISO, deISO, dataBR } from './nos-core.js';

fs.onSnapshot(fs.doc(db, 'config', 'encontro'), s => {
  const box = $('encontro'), x = s.exists() ? s.data() : null;
  const falta = x && x.data ? Math.round((deISO(x.data) - deISO(hojeISO())) / 864e5) : -1;
  box.hidden = falta < 0; if (box.hidden) return;
  box.replaceChildren(el('p', 'nv-mini', x.titulo || 'Próximo encontro'),
    el('b', null, falta === 0 ? 'É hoje 💜' : falta === 1 ? 'É amanhã!' : 'faltam ' + falta + ' dias'),
    el('p', null, dataBR(deISO(x.data), { weekday: 'long', day: 'numeric', month: 'long' }) + (x.local ? ' · ' + x.local : '')));
}, e => console.warn('Encontro indisponível', e));

const btn = $('avisar-me'), st = $('avisar-st');
const suporta = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const chave = s => Uint8Array.from(atob((s + '='.repeat((4 - s.length % 4) % 4)).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
async function inscrever() {
  const reg = await navigator.serviceWorker.ready;
  const sub = await reg.pushManager.getSubscription() || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: chave(VAPID_PUBLICA) });
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(sub.endpoint));
  const id = [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join('');
  await fs.setDoc(fs.doc(db, 'inscricoes', id), { sub: JSON.stringify(sub), atualizadoEm: agora() });
}
if (btn && VAPID_PUBLICA !== 'COLE_AQUI') {
  if (!suporta) st.textContent = 'Para receber avisos no iPhone, adicione o blog à Tela de Início e abra por lá.';
  else if (Notification.permission === 'granted') inscrever().then(() => st.textContent = '🔔 Avisos ligados neste celular.').catch(e => { console.error(e); btn.hidden = false; });
  else if (Notification.permission === 'default') btn.hidden = false;
  btn.onclick = async () => {
    btn.disabled = true;
    try {
      if (await Notification.requestPermission() !== 'granted') st.textContent = 'Tudo bem. Dá pra ligar depois nas configurações.';
      else { await inscrever(); btn.hidden = true; st.textContent = '🔔 Pronto! Eu te aviso quando tiver coisa nova.'; }
    } catch (e) { console.error(e); st.textContent = 'Não consegui ligar os avisos agora.'; }
    btn.disabled = false;
  };
}
