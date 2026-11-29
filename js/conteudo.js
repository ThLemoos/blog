// =====================================================================
//  SEUS TEXTOS: é só neste arquivo que você precisa mexer.
//  Tudo que está entre [colchetes] é exemplo: troque pelo seu texto.
//  Atenção: quem abrir o código-fonte do site consegue ler este arquivo.
// =====================================================================

// ---------- "Abra quando…" ----------
// id: não repita e não mude depois (é ele que lembra o que ela já abriu).
// texto: use crases ` ` ; linha em branco vira parágrafo novo.
export const CARTAS = [
  { id: 'saudade',  emoji: '🥺', titulo: 'estiver com saudade', texto: `[Escreva aqui a carta para quando ela estiver com saudade.]` },
  { id: 'brava',    emoji: '😤', titulo: 'estiver brava comigo', texto: `[Escreva aqui a carta para quando ela estiver brava com você.]` },
  { id: 'sono',     emoji: '🌙', titulo: 'não conseguir dormir', texto: `[Escreva aqui a carta para as noites sem sono.]` },
  { id: 'dia-ruim', emoji: '🌧️', titulo: 'tiver um dia ruim', texto: `[Escreva aqui a carta para um dia difícil.]` },
  { id: 'feliz',    emoji: '🎉', titulo: 'estiver muito feliz', texto: `[Escreva aqui a carta para um dia de comemoração.]` },
  { id: 'duvida',   emoji: '🤍', titulo: 'precisar lembrar do que eu sinto', texto: `[Escreva aqui.]` }
];

// ---------- Pergunta do dia ----------
// Uma por dia, na ordem. Quando a lista acaba, recomeça (as respostas antigas continuam salvas).
export const PERGUNTAS_DO_DIA = [
  'O que te fez sorrir hoje?',
  'Qual foi a primeira coisa que você reparou em mim?',
  'Que música combina com a gente?',
  'Qual momento nosso você viveria de novo?',
  'O que eu faço que te traz mais tranquilidade?',
  'Que lugar você quer conhecer comigo?',
  'Do que você mais sentiu falta esta semana?',
  'Qual comida você quer que a gente prove junto?',
  'O que você quer que a gente faça mais vezes?',
  'Quando foi a última vez que você pensou em mim e riu sozinha(o)?',
  'O que significa cuidado pra você?',
  'Qual é um sonho seu que eu talvez ainda não saiba?',
  'Como seria um domingo perfeito pra gente?',
  'Pelo que você é grato(a) hoje?',
  'O que você aprendeu sobre mim ultimamente?',
  'Qual filme a gente precisa assistir?',
  'O que faz a saudade bater na hora?',
  'Como você gosta de receber carinho num dia difícil?',
  'Qual plano você quer tirar do papel no ano que vem?',
  'Que foto nossa é a sua preferida, e por quê?',
  'O que você pediria em oração pra nós dois?'
];
export const INICIO_PERGUNTAS = '2026-12-01'; // dia da primeira pergunta

// ---------- Quiz "quanto você me conhece" ----------
// certa = posição da resposta certa, começando em 0. CONFIRA todas antes de publicar.
export const QUIZ = [
  { p: '[Qual é a minha comida preferida?]', op: ['[opção A]', '[opção B]', '[opção C]', '[opção D]'], certa: 0 },
  { p: '[Qual é o meu time?]', op: ['[opção A]', '[opção B]', '[opção C]', '[opção D]'], certa: 0 },
  { p: '[O que mais me tira do sério?]', op: ['[opção A]', '[opção B]', '[opção C]', '[opção D]'], certa: 0 },
  { p: '[Qual é o meu maior sonho?]', op: ['[opção A]', '[opção B]', '[opção C]', '[opção D]'], certa: 0 },
  { p: '[Como eu demonstro carinho?]', op: ['[opção A]', '[opção B]', '[opção C]', '[opção D]'], certa: 0 }
];
// min = porcentagem mínima de acertos da faixa (da maior para a menor)
export const QUIZ_FAIXAS = [
  { min: 100, titulo: 'Gabaritou!', msg: '[Mensagem pra quando ela acertar tudo.]' },
  { min: 70,  titulo: 'Você me conhece bem', msg: '[Mensagem pra quem acertou quase tudo.]' },
  { min: 40,  titulo: 'Estamos no caminho', msg: '[Mensagem pra quem acertou metade.]' },
  { min: 0,   titulo: 'Precisamos de mais encontros', msg: '[Mensagem pra poucos acertos.]' }
];

// ---------- Mensagem de voz ----------
// Grave no celular, salve em audio/mensagem.mp3 (ou .m4a e troque o nome aqui).
export const VOZ = {
  arquivo: '../audio/mensagem.mp3',
  titulo: 'Uma coisa que eu queria que você ouvisse',
  legenda: '[Uma frase curta antes de ela apertar o play.]'
};

// ---------- Notificações ----------
// Cole a chave PÚBLICA VAPID (veja o LEIA-ME). A chave privada NUNCA vem para o site.
export const VAPID_PUBLICA = 'COLE_AQUI';
