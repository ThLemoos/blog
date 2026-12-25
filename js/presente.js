(() => {
    const etapas = [
        ['📦', 'Pedido confirmado', 'Presente escolhido e separado com muito carinho.'],
        ['🎀', 'Embalando', 'O entregador está brigando com a fita adesiva.'],
        ['🚿', 'Entregador se arrumando', 'Tomando banho. Isso pode levar um tempinho.'],
        ['🧴', 'Controle de qualidade', 'Entregador passando perfume.'],
        ['🛵', 'Saiu para entrega', 'Ele está mais perto do que você imagina.'],
        ['⚠️', 'Tentativa de entrega', 'A destinatária é linda demais. O entregador precisou respirar.'],
        ['📍', 'Seu entregador chegou!', 'Levante os olhos do celular e olhe para ele.']
    ];

    const $ = id => document.getElementById(id);
    const botao = $('rastrear');

    function confete() {
        const itens = ['🎉', '💖', '✨', '🎁'];
        for (let i = 0; i < 40; i++) {
            const c = document.createElement('span');
            c.className = 'confete';
            c.setAttribute('aria-hidden', 'true');
            c.textContent = itens[i % itens.length];
            c.style.left = Math.random() * 100 + 'vw';
            c.style.animationDuration = 2.5 + Math.random() * 2.5 + 's';
            c.style.animationDelay = Math.random() * 1.5 + 's';
            c.addEventListener('animationend', () => c.remove());
            document.body.appendChild(c);
        }
    }

    function avancar(i) {
        const [emoji, titulo, texto] = etapas[i];
        const li = document.createElement('li');
        li.className = 'surge';
        const q = document.createElement('span');
        q.className = 'q';
        q.textContent = titulo;
        const p = document.createElement('p');
        p.textContent = texto;
        li.append(q, p);
        $('lista').prepend(li);
        $('emoji').textContent = emoji;
        $('barra').style.width = (i + 1) / etapas.length * 100 + '%';
        if (i === etapas.length - 1) confete();
        else setTimeout(() => avancar(i + 1), 20000);
    }

    botao.addEventListener('click', () => {
        botao.hidden = true;
        avancar(0);
    });
})();
