// Roda no GitHub Actions. Envia (1) avisos agendados no painel e (2) "falta um dia" do próximo encontro.
import admin from 'firebase-admin';
import webpush from 'web-push';

const { FIREBASE_SERVICE_ACCOUNT, VAPID_PUBLIC, VAPID_PRIVATE, VAPID_EMAIL } = process.env;
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(FIREBASE_SERVICE_ACCOUNT)) });
const db = admin.firestore();
webpush.setVapidDetails('mailto:' + VAPID_EMAIL, VAPID_PUBLIC, VAPID_PRIVATE);
const diaBR = ms => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(ms);
const horaBR = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Sao_Paulo', hour: '2-digit', hourCycle: 'h23' }).format(Date.now()));

let aparelhos = null;
async function mandar(titulo, corpo, url) {
  aparelhos ??= (await db.collection('inscricoes').get()).docs;
  let ok = 0;
  for (const d of aparelhos) {
    try { await webpush.sendNotification(JSON.parse(d.data().sub), JSON.stringify({ titulo, corpo, url }), { TTL: 86400 }); ok++; }
    catch (e) {
      if (e.statusCode === 404 || e.statusCode === 410) await d.ref.delete();
      else console.error('Falha no envio:', e.statusCode || e.message);
    }
  }
  return ok;
}

const pendentes = await db.collection('avisos').where('enviado', '==', false).get();
for (const d of pendentes.docs) {
  const a = d.data();
  if (a.quando.toMillis() > Date.now()) continue;
  if (await mandar('Nosso blog 💜', a.texto, a.url)) await d.ref.update({ enviado: true });
}

const enc = (await db.doc('config/encontro').get()).data();
if (enc?.data && enc.data === diaBR(Date.now() + 864e5) && horaBR >= 9 && horaBR < 22) {
  const marca = db.doc('config/avisoEncontro');
  if ((await marca.get()).data()?.data !== enc.data) {
    if (await mandar('Falta um dia 💜', (enc.titulo || 'Nosso encontro') + ' é amanhã!', './')) await marca.set({ data: enc.data });
  }
}
// (3) posts que destrancam em data marcada. Para um post novo, acrescente uma linha.
// As duas primeiras datas são as de js/noite-dados.js (abreEm) e js/post6.js (ABRE_EM).
const DESTRANCAM = [
  { id: 'post10', quando: '2026-12-15T01:30:00.000Z', url: './' },
  { id: 'capsula', quando: '2027-01-01T09:00:00-03:00', url: 'posts/post-6.html' }
];
for (const p of DESTRANCAM) {
  const passou = Date.now() - Date.parse(p.quando);
  if (passou < 0 || passou > 2 * 864e5) continue;
  const marca = db.doc('config/destrancado_' + p.id);
  if ((await marca.get()).exists) continue;
  if (await mandar('Nosso blog 💜', 'Tem coisa nova no nosso blog.', p.url)) await marca.set({ enviadoEm: new Date() });
}
console.log('Concluído.');
