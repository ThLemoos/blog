// Apresentação "O que há de novo": abre sozinha na primeira visita e fica guardada no botão ✨ Novidades.
(function () {
    'use strict';

    // ===================== EDITE AQUI =====================
    // Quando lançar outra atualização: troque as telas abaixo E mude a VERSAO.
    // Mudando a VERSAO, a apresentação volta a abrir sozinha uma vez.
    var VERSAO = '2026-11';
    var TELAS = [
        { emoji: '🔁', titulo: 'Bem-vinda à atualização v0.2 Tem coisa nova no nosso blog', texto: 'Preparei mais um pedaço desse lugar pra gente. Deixa eu te mostrar antes de você usar.' },
        { emoji: '🗓️', titulo: 'Contador de dias', texto: 'Coloquei um contador de dias no início da página. Aliás, feliz 3 meses e 1 dia!' },
        { emoji: '🎶', titulo: 'Nossa playlist', texto: 'Cole o link de uma música do Deezer, Spotify ou YouTube e conte por que lembrou dela. As minhas também aparecem lá.' },
        { emoji: '📸', titulo: 'Linha do tempo', texto: 'A nossa história em fotos, contando tudo o que aconteceu até aqui. Nós dois podemos adicionar, com legenda e lugar. Quando ver esse atualização me avise para adicionarmos juntos.' },
        { emoji: '🎡', titulo: 'Roleta de lugares/coisas para fazer', texto: 'Sem saber o que fazer? Coloque ideias na lista, gire a roleta e deixe a sorte escolher. Depois é só marcar o que a gente já viveu.' },
        { emoji: '🔁', titulo: 'Os posts agora têm reações no final', texto: 'Você pode reagir e dizer como se sentiu após terminar cada post. Aliás, os antigos também têm. Vai reagir agora!!!' },
        { emoji: '❤️', titulo: 'Agora é com você', texto: 'Tudo isso está em “Nossas coisas”, na página inicial. Se quiser rever esta apresentação, toque em 🔁 Rever as novidades no final da página.' }
    ];
    // ======================================================

    var CHAVE = 'novidades_vistas';
    function visto() { try { return localStorage.getItem(CHAVE); } catch (_) { return null; } }
    function marcar() { try { localStorage.setItem(CHAVE, VERSAO); } catch (_) { } }
    function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
    function botao(cls, txt, ao) { var b = el('button', cls, txt); b.type = 'button'; b.addEventListener('click', ao); return b; }

    var dlg = el('dialog', 'ap'); if (!dlg.showModal) return;
    dlg.setAttribute('aria-labelledby', 'ap-titulo');
    var pular = botao('ap-pular', 'Fechar ×', fechar);
    var corpo = el('div', 'ap-corpo'); corpo.setAttribute('aria-live', 'polite');
    var emoji = el('div', 'ap-emoji'); emoji.setAttribute('aria-hidden', 'true');
    var titulo = el('h2'); titulo.id = 'ap-titulo';
    var texto = el('p');
    corpo.append(emoji, titulo, texto);
    var pontos = el('div', 'ap-pontos'); pontos.setAttribute('aria-hidden', 'true');
    TELAS.forEach(function () { pontos.append(el('i')); });
    var voltar = botao('ap-voltar', 'Voltar', function () { ir(atual - 1); });
    var seguir = botao('ap-seguir', '', function () {
        if (atual < TELAS.length - 1) { ir(atual + 1); return; }
        fechar();
        var alvo = document.getElementById('nosso-canto');
        if (alvo) alvo.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
    var acoes = el('div', 'ap-acoes'); acoes.append(voltar, seguir);
    dlg.append(pular, corpo, pontos, acoes);
    document.body.append(dlg);

    var atual = 0;
    function ir(i) {
        atual = Math.max(0, Math.min(TELAS.length - 1, i));
        var t = TELAS[atual];
        emoji.textContent = t.emoji; titulo.textContent = t.titulo; texto.textContent = t.texto;
        Array.prototype.forEach.call(pontos.children, function (p, k) { p.className = k === atual ? 'on' : ''; });
        voltar.style.visibility = atual ? 'visible' : 'hidden';
        seguir.textContent = atual === TELAS.length - 1 ? 'Ir ver' : 'Próximo';
        corpo.classList.remove('ap-entra'); void corpo.offsetWidth; corpo.classList.add('ap-entra');
    }
    function abrir() { ir(0); if (!dlg.open) dlg.showModal(); seguir.focus(); }
    function fechar() { dlg.close(); }
    dlg.addEventListener('close', marcar); // vale para o botão, o Esc e o "Ir ver"

    // arrastar para os lados no celular
    var x0 = null;
    dlg.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    dlg.addEventListener('touchend', function (e) {
        if (x0 === null) return;
        var d = e.changedTouches[0].clientX - x0; x0 = null;
        if (Math.abs(d) > 50) ir(atual + (d < 0 ? 1 : -1));
    });

    var rodape = document.querySelector('footer');
    if (rodape) { var fim = el('div', 'ap-fim'); fim.append(botao('ap-guardada', '🔁 Rever as novidades', abrir)); rodape.before(fim); }

    // ?novidades no fim do endereço força a abertura (para você testar)
    if (location.search.indexOf('novidades') >= 0 || visto() !== VERSAO) setTimeout(abrir, 700);
})();
