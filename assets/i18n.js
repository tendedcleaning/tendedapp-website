// Tended website: English is written in the page; Spanish and Portuguese swap in here.
(function () {
  var T = {
    es: {
      'nav.how': 'Cómo funciona', 'nav.pricing': 'Precios', 'nav.faq': 'Preguntas',
      'hero.pill': 'Hecha por una dueña de empresa de limpieza',
      'hero.h1a': 'Tu negocio de limpieza,', 'hero.h1b': 'en orden',
      'hero.lead': 'Horarios, tu equipo, recordatorios a clientes y facturas, todo en una app amigable. Menos malabares, más brillo.',
      'hero.cta': 'Quiero acceso anticipado', 'hero.cta2': 'Ver cómo funciona',
      'hero.tiny': 'Limpiadoras y clientes la usan siempre gratis.',
      'ph.today': 'Hoy', 'ph.job': 'Limpieza regular · 2 h', 'ph.onway': 'Voy en camino', 'ph.job2': 'Limpieza profunda · 3 h', 'ph.note': 'Factura TC-0107 pagada + $20 de propina',
      'fl.reminder': 'Recordatorio enviado', 'fl.lockbox': 'Código de la caja desbloqueado', 'fl.paid': '¡Pagado!',
      'tk.1': 'Horarios', 'tk.2': 'Horas del equipo', 'tk.3': 'Recordatorios por texto', 'tk.4': 'Facturas el mismo día', 'tk.5': 'Propinas', 'tk.6': 'Códigos de acceso', 'tk.7': 'Impuestos incluidos', 'tk.8': '3 idiomas',
      'who.h': 'Una app, tres sombreros', 'who.sub': 'Cada persona tiene su propia pantalla, hecha para ella.',
      'who.o': 'Dueños', 'who.o1': 'Ve todo el día de un vistazo', 'who.o2': 'Sabe cuándo llega y se va cada limpiadora', 'who.o3': 'Envía facturas el mismo día, con impuestos', 'who.o4': 'Controla ingresos, propinas y gastos',
      'who.c': 'Limpiadoras', 'who.c1': 'Los trabajos de hoy, direcciones y notas', 'who.c2': 'Toca "Voy en camino", "Empezar" y "Terminar"', 'who.c3': 'El código de la caja aparece solo cuando es la hora', 'who.c4': 'Ve tus horas y propinas',
      'who.k': 'Clientes', 'who.k1': 'Un recordatorio el día antes', 'who.k2': 'Saben cuándo la limpiadora va en camino', 'who.k3': 'Piden extras u otro horario', 'who.k4': 'Facturas y mensajes en un solo lugar',
      'how.h': 'Un día con Tended', 'how.sub': 'Del recordatorio a la propina, sin una sola nota adhesiva.',
      'how.1h': 'Sale el recordatorio', 'how.1': 'Los clientes reciben un mensaje amable el día antes.',
      'how.2h': '"Voy en camino"', 'how.2': 'Tu limpiadora toca, el cliente se entera y aparece el código de la caja.',
      'how.3h': 'Empezar, limpiar, terminar', 'how.3': 'Horas reales, guardadas al momento. Lo ves desde donde estés.',
      'how.4h': 'Factura el mismo día', 'how.4': 'Numerada, con impuestos para los clientes que los pagan.',
      'how.5h': 'Pagado, y con propina', 'how.5': 'La propina va a la limpiadora que hizo el trabajo. Todos felices.',
      'lang.h': 'Habla el idioma de tu equipo', 'lang.sub': 'Inglés, español y portugués. Cada persona elige el suyo, y funciona con la moneda, la hora y el formato de teléfono de tu país.',
      'pr.h': 'Precios simples', 'pr.sub': 'Sin cobro por limpiadora. Limpiadoras y clientes nunca pagan.',
      'pr.solo': 'Solo', 'pr.solo.who': 'Para quien limpia por su cuenta', 'pr.mo': '/mes',
      'pr.f1': 'Clientes, agenda y facturas', 'pr.f2': 'App para clientes y recordatorios', 'pr.s3': '50 recordatorios por mensaje de texto al mes',
      'pr.fav': 'La favorita', 'pr.biz': 'Business', 'pr.biz.who': 'Para dueños con equipo',
      'pr.b1': 'Todo lo de Solo', 'pr.b3': 'Horas, pagos y propinas del equipo', 
      'pr.note': 'Precios en dólares canadienses; pueden aplicarse impuestos. Los mensajes de texto son para Canadá y EE. UU.; en los demás países los clientes reciben notificaciones gratis en el teléfono.',
      'faq.h': 'Preguntas',
      'free.h': 'Gratis para tus limpiadoras y clientes', 'free.sub': 'Solo paga el negocio. Tu equipo y tus clientes descargan Tended gratis.', 'free.c': 'Limpiadoras', 'free.c1': 'Su día, las notas de cada casa, sus horas y su pago, todo en una app.', 'free.k': 'Clientes', 'free.k1': 'Recordatorios, mensajes contigo, extras y facturas en un solo lugar. Invita a tus clientes a descargarla: reciben avisos al instante gratis y tus mensajes de texto del mes rinden más.',
      'faq.q5': '¿Mis clientes deberían descargar la app?', 'faq.a5': 'Sí, lo recomendamos. Es gratis para ellos. Reciben recordatorios y avisos al instante, pueden escribirte, pedir una limpieza profunda o pagar una factura desde el teléfono. Los clientes sin la app igual reciben recordatorios por texto.',
      'who.o5': 'Ve a tus clientes en un mapa por día de limpieza, y agenda a los nuevos cerca de tus rutas', 'pr.f3': 'Mapa de clientes para organizar tus días por zona',
      'pr.b2': 'Hasta 10 limpiadoras, sin costo por limpiadora', 'pr.b5': 'Tus respuestas llegan a los clientes por texto', 'pr.b4': '100 mensajes de texto al mes', 'pr.plus': 'Business Plus', 'pr.plus.who': 'Para equipos que crecen', 'pr.p1': 'Todo lo de Business', 'pr.p2': 'Hasta 25 limpiadoras', 'pr.p3': '250 mensajes de texto al mes', 'pr.p4': 'Exportación de pagos para tu contador',
      'pk.h': '¿Necesitas más textos?', 'pk.1': 'Agrega textos extra cuando quieras. No vencen.', 'pk.100': '100 textos', 'pk.250': '250 textos', 'pk.more': '¿Más de 25 limpiadoras? Escribe a support@tendedapp.ca y armamos un plan para tu equipo.',
      'pr.noteus': 'Precios en dólares estadounidenses; pueden aplicarse impuestos. Los mensajes de texto son para Canadá y EE. UU.; en los demás países los clientes reciben notificaciones gratis en el teléfono.',
      'cur.ca': 'Canadá · CA$', 'cur.us': 'Estados Unidos · US$',
      'faq.q1': '¿Mis limpiadoras y clientes tienen que pagar?', 'faq.a1': 'Nunca. Solo paga el negocio. Limpiadoras y clientes descargan la app gratis.',
      'faq.q2': '¿Funciona en iPhone y Android?', 'faq.a2': 'Sí, y también en cualquier computadora. Las apps llegan pronto a App Store y Google Play.',
      'faq.q3': '¿Quién hizo Tended?', 'faq.a3': 'Tended fue creada por la dueña de una empresa de limpieza en Toronto, para cómo trabajan de verdad los negocios de limpieza.',
      'faq.q4': '¿La información de mis clientes está segura?', 'faq.a4': 'Cada persona ve solo lo que necesita. Las limpiadoras nunca ven teléfonos ni pagos de los clientes, y el código de la caja solo aparece después de tocar "Voy en camino".',
      'faq.q5': '¿Puedo probarla primero?', 'faq.a5': 'Sí. Pide acceso anticipado y te ayudamos a empezar.',
      'dl.h': 'Muy pronto en tu teléfono', 'dl.sub': 'Tended está casi lista para App Store y Google Play. ¿Quieres entrar antes? Escríbenos y te ayudamos a empezar.', 'dl.soon': 'pronto', 'dl.mail': 'Escríbenos:',
      'ft.privacy': 'Política de privacidad', 'ft.terms': 'Términos de uso', 'ft.proud': 'Orgullosamente canadiense'
    },
    pt: {
      'nav.how': 'Como funciona', 'nav.pricing': 'Preços', 'nav.faq': 'Perguntas',
      'hero.pill': 'Feito por uma dona de empresa de limpeza',
      'hero.h1a': 'Sua empresa de limpeza,', 'hero.h1b': 'em ordem',
      'hero.lead': 'Agenda, sua equipe, lembretes para clientes e faturas, tudo num app simpático. Menos correria, mais brilho.',
      'hero.cta': 'Quero acesso antecipado', 'hero.cta2': 'Ver como funciona',
      'hero.tiny': 'Diaristas e clientes usam sempre de graça.',
      'ph.today': 'Hoje', 'ph.job': 'Limpeza regular · 2 h', 'ph.onway': 'Estou a caminho', 'ph.job2': 'Limpeza profunda · 3 h', 'ph.note': 'Fatura TC-0107 paga + $20 de gorjeta',
      'fl.reminder': 'Lembrete enviado', 'fl.lockbox': 'Código da caixa liberado', 'fl.paid': 'Pago!',
      'tk.1': 'Agenda', 'tk.2': 'Horas da equipe', 'tk.3': 'Lembretes por SMS', 'tk.4': 'Faturas no mesmo dia', 'tk.5': 'Gorjetas', 'tk.6': 'Códigos de acesso', 'tk.7': 'Impostos calculados', 'tk.8': '3 idiomas',
      'who.h': 'Um app, três chapéus', 'who.sub': 'Cada pessoa tem a sua própria tela, feita para ela.',
      'who.o': 'Donos', 'who.o1': 'Veja o dia inteiro num relance', 'who.o2': 'Saiba quando cada diarista chega e sai', 'who.o3': 'Envie faturas no mesmo dia, com imposto', 'who.o4': 'Acompanhe ganhos, gorjetas e despesas',
      'who.c': 'Diaristas', 'who.c1': 'Os trabalhos de hoje, endereços e notas', 'who.c2': 'Toque "Estou a caminho", "Começar" e "Terminar"', 'who.c3': 'O código da caixa aparece só na hora certa', 'who.c4': 'Veja suas horas e gorjetas',
      'who.k': 'Clientes', 'who.k1': 'Um lembrete no dia anterior', 'who.k2': 'Sabem quando a diarista está a caminho', 'who.k3': 'Pedem extras ou outro horário', 'who.k4': 'Faturas e mensagens num só lugar',
      'how.h': 'Um dia com o Tended', 'how.sub': 'Do lembrete à gorjeta, sem nenhum papelzinho.',
      'how.1h': 'O lembrete sai', 'how.1': 'Os clientes recebem uma mensagem simpática no dia anterior.',
      'how.2h': '"Estou a caminho"', 'how.2': 'A diarista toca, o cliente fica sabendo e o código da caixa aparece.',
      'how.3h': 'Começar, limpar, terminar', 'how.3': 'Horários reais, salvos na hora. Você vê de qualquer lugar.',
      'how.4h': 'Fatura no mesmo dia', 'how.4': 'Numerada, com imposto para os clientes que pagam.',
      'how.5h': 'Pago, com gorjeta', 'how.5': 'A gorjeta vai para a diarista que fez o trabalho. Todo mundo feliz.',
      'lang.h': 'Fala a língua da sua equipe', 'lang.sub': 'Inglês, espanhol e português. Cada pessoa escolhe a sua, e funciona com a moeda, o fuso horário e o formato de telefone do seu país.',
      'pr.h': 'Preços simples', 'pr.sub': 'Sem cobrança por diarista. Diaristas e clientes nunca pagam.',
      'pr.solo': 'Solo', 'pr.solo.who': 'Para quem trabalha sozinha', 'pr.mo': '/mês',
      'pr.f1': 'Clientes, agenda e faturas', 'pr.f2': 'App para clientes e lembretes', 'pr.s3': '50 lembretes por SMS por mês',
      'pr.fav': 'A favorita', 'pr.biz': 'Business', 'pr.biz.who': 'Para donos com equipe',
      'pr.b1': 'Tudo do Solo', 'pr.b3': 'Horas, pagamentos e gorjetas da equipe', 
      'pr.note': 'Preços em dólares canadenses; impostos podem ser aplicados. SMS só no Canadá e nos EUA; nos outros países os clientes recebem notificações grátis no celular.',
      'faq.h': 'Perguntas',
      'free.h': 'Grátis para suas diaristas e clientes', 'free.sub': 'Só a empresa paga. Sua equipe e seus clientes baixam o Tended de graça.', 'free.c': 'Diaristas', 'free.c1': 'O dia delas, as notas de cada casa, horas e pagamento, tudo em um app.', 'free.k': 'Clientes', 'free.k1': 'Lembretes, mensagens com você, extras e faturas em um só lugar. Convide seus clientes a baixar: eles recebem avisos na hora de graça, e seus SMS do mês rendem mais.',
      'faq.q5': 'Meus clientes devem baixar o app?', 'faq.a5': 'Sim, recomendamos. É grátis para eles. Recebem lembretes e avisos na hora, podem mandar mensagem, pedir uma limpeza profunda ou pagar uma fatura pelo celular. Clientes sem o app continuam recebendo lembretes por SMS.',
      'who.o5': 'Veja seus clientes no mapa por dia de limpeza, e agende os novos perto das suas rotas', 'pr.f3': 'Mapa de clientes para organizar seus dias por região',
      'pr.b2': 'Até 10 profissionais, sem taxa por profissional', 'pr.b5': 'Suas respostas chegam aos clientes por SMS', 'pr.b4': '100 SMS por mês', 'pr.plus': 'Business Plus', 'pr.plus.who': 'Para equipes que crescem', 'pr.p1': 'Tudo do Business', 'pr.p2': 'Até 25 profissionais', 'pr.p3': '250 SMS por mês', 'pr.p4': 'Exportação de pagamentos para o seu contador',
      'pk.h': 'Precisa de mais SMS?', 'pk.1': 'Adicione SMS extras quando quiser. Eles não vencem.', 'pk.100': '100 SMS', 'pk.250': '250 SMS', 'pk.more': 'Mais de 25 profissionais? Escreva para support@tendedapp.ca e montamos um plano para sua equipe.',
      'pr.noteus': 'Preços em dólares americanos; impostos podem ser aplicados. SMS só no Canadá e nos EUA; nos outros países os clientes recebem notificações grátis no celular.',
      'cur.ca': 'Canadá · CA$', 'cur.us': 'Estados Unidos · US$',
      'faq.q1': 'Minhas diaristas e clientes precisam pagar?', 'faq.a1': 'Nunca. Só a empresa paga. Diaristas e clientes baixam o app de graça.',
      'faq.q2': 'Funciona no iPhone e no Android?', 'faq.a2': 'Sim, e também em qualquer computador. Os apps chegam em breve à App Store e ao Google Play.',
      'faq.q3': 'Quem criou o Tended?', 'faq.a3': 'O Tended foi criado pela dona de uma empresa de limpeza em Toronto, do jeito que as empresas de limpeza trabalham de verdade.',
      'faq.q4': 'As informações dos meus clientes ficam seguras?', 'faq.a4': 'Cada pessoa vê só o que precisa. As diaristas nunca veem telefones nem pagamentos dos clientes, e o código da caixa só aparece depois de tocar "Estou a caminho".',
      'faq.q5': 'Posso testar antes?', 'faq.a5': 'Sim. Peça acesso antecipado e a gente te ajuda a começar.',
      'dl.h': 'Em breve no seu celular', 'dl.sub': 'O Tended está quase pronto para a App Store e o Google Play. Quer entrar antes? Escreva para a gente e te ajudamos a começar.', 'dl.soon': 'em breve', 'dl.mail': 'Escreva para:',
      'ft.privacy': 'Política de privacidade', 'ft.terms': 'Termos de uso', 'ft.proud': 'Orgulhosamente canadense'
    }
  };
  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  nodes.forEach(function (n) { n.setAttribute('data-en', n.textContent); });
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-lang]'));
  function set(lang) {
    var dict = T[lang] || {};
    nodes.forEach(function (n) {
      var k = n.getAttribute('data-i18n');
      n.textContent = lang === 'en' ? n.getAttribute('data-en') : (dict[k] || n.getAttribute('data-en'));
    });
    document.documentElement.lang = lang;
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    try { localStorage.setItem('tended.lang', lang); } catch (e) {}
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { set(b.getAttribute('data-lang')); }); });
  var start = 'en';
  try { start = localStorage.getItem('tended.lang') || ''; } catch (e) {}
  if (!start) { var nav = (navigator.language || 'en').slice(0, 2); start = T[nav] ? nav : 'en'; }
  if (start !== 'en') set(start);
})();
