import { VOZ } from './conteudo.js';
import { $, el } from './nos-core.js';
const a = $('voz-audio'), play = $('voz-play'), pos = $('voz-pos');
$('voz-t').textContent = VOZ.titulo; $('voz-l').textContent = VOZ.legenda; a.src = VOZ.arquivo;
const barras = Array.from({ length: 40 }, (_, i) => { const b = el('i'); b.style.height = (18 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * .45)) * 46) + 'px'; $('onda').append(b); return b; });
const mmss = s => isFinite(s) ? Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0') : '0:00';
function pinta() {
  const k = a.duration ? a.currentTime / a.duration : 0;
  pos.value = Math.round(k * 1000); barras.forEach((b, i) => b.classList.toggle('on', i / barras.length < k));
  $('voz-tempo').textContent = mmss(a.currentTime) + ' / ' + mmss(a.duration);
}
const semAudio = () => { $('voz-st').textContent = 'O áudio ainda não está disponível.'; };
play.onclick = () => a.paused ? a.play().catch(semAudio) : a.pause();
a.onplay = () => { play.textContent = '⏸'; play.setAttribute('aria-label', 'Pausar'); };
a.onpause = () => { play.textContent = '▶'; play.setAttribute('aria-label', 'Tocar'); };
a.ontimeupdate = a.onloadedmetadata = pinta; a.onerror = semAudio;
pos.oninput = () => { if (a.duration) a.currentTime = pos.value / 1000 * a.duration; };
