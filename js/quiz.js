import { QUIZ, QUIZ_FAIXAS } from './conteudo.js';
import { db, fs, $, el, botao, agora } from './nos-core.js';
let i = 0, pontos = 0, escolhas = [];
const box = $('quiz');
function pergunta() {
  const q = QUIZ[i];
  const ops = q.op.map((t, k) => botao('nv-op', t, () => responder(k)));
  box.replaceChildren(el('p', 'nv-mini', `pergunta ${i + 1} de ${QUIZ.length}`), el('h3', null, q.p), ...ops);
}
function responder(k) {
  const q = QUIZ[i], ops = box.querySelectorAll('.nv-op');
  ops.forEach(o => o.disabled = true);
  ops[q.certa].classList.add('certa'); if (k !== q.certa) ops[k].classList.add('errada'); else pontos++;
  escolhas.push({ pergunta: q.p, resposta: q.op[k] + (k === q.certa ? ' ✔' : ' ✘') });
  box.append(botao('cta', i + 1 < QUIZ.length ? 'Próxima' : 'Ver resultado', () => { i++; i < QUIZ.length ? pergunta() : fim(); }));
}
async function fim() {
  const pct = Math.round(pontos / QUIZ.length * 100), f = QUIZ_FAIXAS.find(x => pct >= x.min);
  const st = el('p', 'nv-st', 'Enviando o resultado…');
  box.replaceChildren(el('p', 'nv-mini', `${pontos} de ${QUIZ.length} · ${pct}%`), el('h3', null, f.titulo), el('p', null, f.msg),
    botao('cta', 'Jogar de novo', () => { i = 0; pontos = 0; escolhas = []; pergunta(); }), st);
  try {
    await fs.addDoc(fs.collection(db, 'respostas'), { post: 'quiz', itens: [{ pergunta: 'Placar', resposta: `${pontos} de ${QUIZ.length} (${pct}%)` }, ...escolhas], criadoEm: agora() });
    st.textContent = 'Resultado enviado.';
  } catch (e) { console.error(e); st.textContent = 'Não consegui enviar o resultado.'; }
}
pergunta();
