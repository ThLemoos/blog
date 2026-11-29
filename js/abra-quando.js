import { CARTAS } from './conteudo.js';
import { $, el, botao, ler, gravar } from './nos-core.js';
const lidas = new Set(ler('aq_lidas', []));
function desenha() {
  $('cofre').replaceChildren(...CARTAS.map(c => {
    const b = botao('nv-env' + (lidas.has(c.id) ? ' lida' : ''), null, () => abrir(c));
    const i = el('i', null, c.emoji); i.setAttribute('aria-hidden', 'true');
    b.append(i, el('small', null, lidas.has(c.id) ? 'já aberta · reler' : 'abra quando…'), el('b', null, c.titulo));
    return b;
  }));
}
function abrir(c) {
  if (!lidas.has(c.id) && !confirm('Abrir a carta de quando você ' + c.titulo + '?')) return;
  $('carta-t').textContent = c.titulo; $('carta-x').textContent = c.texto;
  $('carta').showModal(); lidas.add(c.id); gravar('aq_lidas', [...lidas]); desenha();
}
$('fechar').onclick = () => $('carta').close();
desenha();
