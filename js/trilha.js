// Trilha de fundo: mostra um botão 🎵 nos posts. A música é a que você marcar como "trilha" no painel.
// O navegador não deixa tocar sozinho: ela precisa tocar no botão.
import { db, fs, el, botao, lerMusica, player } from './nos-core.js';
try {
  const s = await fs.getDoc(fs.doc(db, 'config', 'trilha'));
  const m = s.exists() && lerMusica(s.data().url);
  if (m) {
    const box = el('div', 'trilha'), area = el('div');
    const b = botao('', '🎵', () => {
      if (area.firstChild) { area.replaceChildren(); b.textContent = '🎵'; }
      else { area.append(player(m)); b.textContent = '✕'; }
    });
    b.setAttribute('aria-label', 'Trilha sonora: ' + (s.data().nome || 'nossa música'));
    box.append(area, b); document.body.append(box);
  }
} catch (e) { console.warn('Trilha indisponível', e); }
