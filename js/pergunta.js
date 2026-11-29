// Pergunta do dia. Quem garante o "sem ver a resposta do outro" são as regras do Firestore.
// perguntas/{dia}/respostas/ela  e  perguntas/{dia}/respostas/ele
import { PERGUNTAS_DO_DIA as LISTA, INICIO_PERGUNTAS as INICIO } from './conteudo.js';
import { db, fs, $, el, botao, ler, gravar, agora, hojeISO, deISO, dataBR } from './nos-core.js';
const dias = d => Math.round((deISO(d) - deISO(INICIO)) / 864e5);
const perguntaDe = d => LISTA[((dias(d) % LISTA.length) + LISTA.length) % LISTA.length];
const hoje = hojeISO() < INICIO ? INICIO : hojeISO();
const ref = (dia, quem) => fs.doc(db, 'perguntas', dia, 'respostas', quem);
function lado(nome, texto) { const d = el('div'); d.append(el('p', 'nv-mini', nome), el('p', null, texto)); return d; }

// a resposta dele só pode ser lida depois que a dela existe
async function buscar(dia) {
  const minha = await fs.getDoc(ref(dia, 'ela'));
  if (!minha.exists()) return { minha: null, dele: null };
  const dele = await fs.getDoc(ref(dia, 'ele'));
  return { minha: minha.data().texto, dele: dele.exists() ? dele.data().texto : null };
}
let parar = null;
function mostrar(minha) {
  $('pd-form').hidden = true; $('pd-lado').hidden = false;
  parar && parar();
  parar = fs.onSnapshot(ref(hoje, 'ele'), s => {
    $('pd-lado').replaceChildren(lado('Você', minha), lado('Thiago', s.exists() ? s.data().texto : '⏳ ainda não respondeu'));
  }, e => { console.error(e); $('pd-st').textContent = 'Não consegui carregar a outra resposta.'; });
}
async function inicio() {
  $('pd-data').textContent = dataBR(deISO(hoje));
  $('pd-q').textContent = perguntaDe(hoje);
  if (hojeISO() < INICIO) { $('pd-form').hidden = true; $('pd-st').textContent = 'A primeira pergunta abre em ' + dataBR(deISO(INICIO)) + '.'; $('pd-q').textContent = 'Em breve'; return; }
  try { const r = await buscar(hoje); if (r.minha !== null) mostrar(r.minha); }
  catch (e) { console.error(e); $('pd-st').textContent = 'Sem conexão com o banco agora.'; }
}
$('pd-ok').onclick = async () => {
  const texto = $('pd-txt').value.trim();
  if (!texto) { $('pd-st').textContent = 'Escreve sua resposta primeiro.'; return; }
  $('pd-ok').disabled = true; $('pd-st').textContent = 'Enviando…';
  try {
    await fs.setDoc(ref(hoje, 'ela'), { texto, pergunta: perguntaDe(hoje), dia: hoje, criadoEm: agora() });
    gravar('pd_dias', [...new Set([hoje, ...ler('pd_dias', [])])]);
    $('pd-st').textContent = ''; mostrar(texto);
  } catch (e) { console.error(e); $('pd-st').textContent = 'Não consegui enviar.'; $('pd-ok').disabled = false; }
};
// histórico: 7 dias por vez, para gastar poucas leituras
let volta = 1;
$('pd-mais').onclick = async () => {
  $('pd-mais').disabled = true;
  try {
    let n = 0;
    for (; n < 7; n++, volta++) {
      const dia = new Date(deISO(hoje) - volta * 864e5).toISOString().slice(0, 10);
      if (dia < INICIO) break;
      const r = await buscar(dia); if (r.minha === null) continue;
      const c = el('div', 'nv-card'), l = el('div', 'nv-lado');
      l.append(lado('Você', r.minha), lado('Thiago', r.dele ?? '⏳ ainda não respondeu'));
      c.append(el('p', 'nv-mini', dataBR(deISO(dia))), el('h3', null, perguntaDe(dia)), l); $('pd-hist').append(c);
    }
    $('pd-mais').hidden = n < 7;
  } catch (e) { console.error(e); }
  $('pd-mais').disabled = false;
};
inicio();
