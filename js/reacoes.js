// Reações no fim de cada post. Vão para a coleção "reacoes" e aparecem no painel.
import { db, fs, el, botao, ler, gravar, agora } from './nos-core.js';
const pagina = (location.pathname.match(/([\w-]+)(?:\.html)?$/) || [])[1] || 'post';
const OPCOES = [['amei', '❤️', 'amei'], ['ri', '😂', 'ri'], ['chorei', '🥹', 'chorei']];
const post = document.title.slice(0, 100);
let tipo = '';
const caixa = el('aside', 'reac'); caixa.setAttribute('aria-label', 'Reagir a este post');
const grupo = el('div', 'reac-b'), frase = el('input', 'nv-campo'), st = el('p', 'nv-st'); st.setAttribute('role', 'status');
frase.maxLength = 200; frase.placeholder = 'Quer deixar uma frase? (opcional)';
const enviar = botao('cta', 'Mandar reação', async () => {
  if (!tipo) { st.textContent = 'Escolhe uma carinha primeiro.'; return; }
  enviar.disabled = true; st.textContent = 'Enviando…';
  try {
    await fs.addDoc(fs.collection(db, 'reacoes'), { pagina, post, tipo, frase: frase.value.trim(), criadoEm: agora() });
    gravar('reac_' + pagina, tipo); frase.value = ''; st.textContent = 'Recebi sua reação 💜';
  } catch (e) { console.error(e); st.textContent = 'Não consegui enviar. Tenta de novo.'; }
  enviar.disabled = false;
});
OPCOES.forEach(([id, emoji, nome]) => {
  const b = botao('', emoji, () => { tipo = id; grupo.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); });
  b.append(el('small', null, nome)); b.setAttribute('aria-pressed', 'false'); grupo.append(b);
});
caixa.append(el('p', null, 'O que esse post te fez sentir?'), grupo, frase, enviar, st);
const anterior = ler('reac_' + pagina, '');
if (anterior) st.textContent = 'Você já reagiu aqui. Pode mandar outra se quiser.';
const rodape = document.querySelector('footer');
if (rodape) rodape.before(caixa); else document.body.append(caixa);
