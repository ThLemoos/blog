// Balanço do chaveiro: três pêndulos (o chaveiro inteiro e cada pingente)
(function () {
    const el = document.getElementById('chaveiro');
    if (!el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const pendulo = (seletor, base, rigidez, fase) =>
        ({ no: el.querySelector(seletor), base, rigidez, fase, ang: 0, vel: 0 });

    const partes = [
        pendulo('.ch-corpo', 0, 6, 0),
        pendulo('.ch-foto', 17, 11, 1.7),   // 17 e -15 = abertura de cada pingente
        pendulo('.ch-frase', -15, 8, 3.4)
    ];

    function empurrar(forca) {
        partes.forEach((p, i) => p.vel += forca * (i ? 1.3 : 1));
    }

    // passar o mouse ou o dedo empurra; tocar/clicar dá um impulso
    let ultimoX = null;
    el.addEventListener('pointermove', e => {
        if (ultimoX !== null) empurrar(Math.max(-6, Math.min(6, (ultimoX - e.clientX) * .35)));
        ultimoX = e.clientX;
    });
    el.addEventListener('pointerleave', () => ultimoX = null);
    el.addEventListener('pointerdown', e => {
        const r = el.getBoundingClientRect();
        empurrar(e.clientX < r.left + r.width / 2 ? -35 : 35);
    });

    let antes = 0, rodando = false;
    function quadro(agora) {
        if (!rodando) return;
        const dt = Math.min((agora - antes) / 1000, .033);
        antes = agora;
        const t = agora / 1000;
        partes.forEach(p => {
            const brisa = Math.sin(t * 1.9 + p.fase) * 14;
            p.vel += (-p.rigidez * p.ang - .9 * p.vel + brisa) * dt;
            p.ang = Math.max(-28, Math.min(28, p.ang + p.vel * dt));
            p.no.style.transform = 'rotate(' + (p.base + p.ang) + 'deg)';
        });
        requestAnimationFrame(quadro);
    }

    // só anima quando o chaveiro está visível na tela
    new IntersectionObserver(([item]) => {
        if (item.isIntersecting && !rodando) {
            rodando = true;
            antes = performance.now();
            requestAnimationFrame(quadro);
        } else if (!item.isIntersecting) rodando = false;
    }).observe(el);
})();