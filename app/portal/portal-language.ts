export const portalLanguages = {
  'pt-BR': 'Português (Brasil)',
  en: 'English',
  'es-ES': 'Español (España)',
  'es-419': 'Español (Latinoamérica)',
} as const
export type PortalLanguage = keyof typeof portalLanguages

const pt = {
  title: 'Portal de estudos', home: 'Voltar ao site', signIn: 'Entrar', signOut: 'Sair da conta', track: 'Sua trilha', menu: 'Menu do portal', studyAreas: 'Áreas de estudo',
  searchMenu: 'Busca de concursos e provas', profile: 'Meu perfil', personal: 'Perfil', agenda: 'Minha rotina', plan: 'Plano de estudo',
  calendar: 'Calendário do Enem', sisu: 'Cursos pelo Sisu', exam: 'Simulado', errors: 'Caderno de erros', essay: 'Redação',
  progress: 'Meu progresso', materials: 'Apostila digital', notes: 'Notas', install: 'Instalar aplicativo', history: 'Consultar histórico', news: 'Notícias e avisos',
  contests: 'Pesquisar concursos', papers: 'Pesquisar provas', settings: 'Configurações',
  preferences: 'Preferências', billing: 'Assinatura e pagamento', privacy: 'Privacidade', guide: 'Manual do portal',
  language: 'Idioma da interface', languageNote: 'As questões, os editais e os materiais desta prévia estão em português.',
  theme: 'Tema do portal', light: 'Tema claro', dark: 'Tema escuro', status: 'Status da assinatura', preview: 'Prévia · assinatura inativa',
  trial: 'Período de teste', trialStatus: (days: number) => `${days} dias grátis · ainda não iniciado`,
  price: 'Mensalidade prevista', perMonth: 'por mês', renewal: 'Próxima renovação', noneScheduled: 'Sem renovação agendada',
  payment: 'Meio de pagamento', noneRegistered: 'Sem meio cadastrado', offer: 'Ver oferta da Trilha da Prova',
  methods: 'Meios de pagamento', refunds: 'Cancelamento e reembolso', privacyPolicy: 'Política de privacidade',
  cookies: 'Política de cookies', terms: 'Termos de uso', delete: 'Remover dados pessoais deste navegador',
  confirm: 'Remover os dados pessoais do perfil neste navegador?', removed: 'Dados pessoais removidos.',
  storage: 'Os dados desta prévia ficam neste navegador. Você pode remover os campos pessoais do perfil aqui.',
  help: [
    ['Organize seu estudo', 'Escolha a prova, marque os dias em que pode estudar e informe o tempo disponível no Plano de estudo. O Perfil guarda seus dados pessoais.'],
    ['Registre o que você fez', 'Em Minha rotina, configure seu plano e marque os blocos da agenda. Simulados e redações finalizados entram automaticamente. Use Registrar outro estudo para o que fez por fora.'],
    ['Pratique e revise', 'Escolha a quantidade de questões e use o cronômetro se quiser. Confira a resolução após terminar.'],
    ['Estude a apostila', 'Escolha um capítulo e alterne entre Leitura e Mapa visual. Baixe o PDF como folha A4, caderno ou cards. Quando a Lumi estiver disponível, selecione parte de um parágrafo para pedir ajuda.'],
    ['Reveja os erros', 'O caderno de erros agenda uma nova tentativa. Depois de acertar, informe o esforço necessário para lembrar. A Lumi usa os resultados dos simulados se você ativar o apoio no perfil.'],
    ['Acompanhe os estudos', 'Em Configurações, abra Consultar histórico. Filtre por atividade, preparação ou data. Com a conta conectada, aguarde a confirmação da sincronização antes de trocar de aparelho.'],
    ['Escreva no caderno', 'Em Redação, abra Escolher tema. Use Aa para títulos e formatação. Em Mais opções, adicione uma folha ou imprima. Clique em Terminei e abra Minha revisão ou solicite uma correção. Em Meus textos, escolha o tema para rever o rascunho e as versões guardadas.'],
    ['Consulte os documentos', 'Em Pesquisar provas, abra os cadernos e gabaritos disponíveis. Acompanhe retificações em Notícias e avisos.'],
  ],
}

const en: typeof pt = {
  title: 'Study portal', home: 'Back to website', signIn: 'Sign in', signOut: 'Sign out', track: 'Your track', menu: 'Portal menu', studyAreas: 'Study areas',
  searchMenu: 'Exam and past paper search', profile: 'My profile', personal: 'Profile', agenda: 'My routine', plan: 'Study plan',
  calendar: 'Enem calendar', sisu: 'Sisu courses', exam: 'Practice test', errors: 'Mistake notebook', essay: 'Essay practice',
  progress: 'My progress', materials: 'Study guide', notes: 'Notes', install: 'Install app', history: 'View history', news: 'News and notices',
  contests: 'Search public service exams', papers: 'Search past papers', settings: 'Settings',
  preferences: 'Preferences', billing: 'Subscription and payment', privacy: 'Privacy', guide: 'Portal guide',
  language: 'Interface language', languageNote: 'Questions, official notices and study materials in this preview are in Portuguese.',
  theme: 'Portal theme', light: 'Light theme', dark: 'Dark theme', status: 'Subscription status', preview: 'Preview · subscription inactive',
  trial: 'Trial period', trialStatus: days => `${days} free days · not yet started`,
  price: 'Planned subscription price', perMonth: 'per month', renewal: 'Next renewal', noneScheduled: 'No renewal scheduled',
  payment: 'Payment method', noneRegistered: 'No payment method on file', offer: 'See the Trilha da Prova offer',
  methods: 'Payment methods', refunds: 'Cancellation and refunds', privacyPolicy: 'Privacy policy',
  cookies: 'Cookie policy', terms: 'Terms of use', delete: 'Remove personal data from this browser',
  confirm: 'Remove the personal profile data from this browser?', removed: 'Personal data removed.',
  storage: 'This preview stores data in this browser. You can remove your personal profile details here.',
  help: [
    ['Plan your study time', 'Choose an exam, select your study days and enter your available time in Study plan. Profile stores your personal details.'],
    ['Log your activities', 'Use Study calendar to log study time and topics. Add completed practice tests and draft versions from their screens or enter the activity manually.'],
    ['Practice and review', 'Choose a question count and use the stopwatch if you like. Review the solutions when you finish.'],
    ['Use the notebook', 'In Essay practice, select Escolher tema to choose a topic. Use Aa for formatting and Mais opções for pages and printing. Select Terminei to review your text or request feedback. Meus textos opens your drafts and saved versions.'],
    ['Read exam documents', 'Open available past papers and answer keys in Search past papers. Check News and notices for official changes.'],
  ],
}

const esES: typeof pt = {
  title: 'Portal de estudio', home: 'Volver al sitio web', signIn: 'Iniciar sesión', signOut: 'Cerrar sesión', track: 'Tu itinerario', menu: 'Menú del portal', studyAreas: 'Áreas de estudio',
  searchMenu: 'Búsqueda de oposiciones y exámenes', profile: 'Mi perfil', personal: 'Perfil', agenda: 'Mi rutina', plan: 'Plan de estudio',
  calendar: 'Calendario del Enem', sisu: 'Titulaciones del Sisu', exam: 'Simulacro', errors: 'Cuaderno de errores', essay: 'Práctica de redacción',
  progress: 'Mi progreso', materials: 'Guía de estudio', notes: 'Notas', install: 'Instalar aplicación', history: 'Consultar historial', news: 'Noticias y avisos',
  contests: 'Buscar oposiciones', papers: 'Buscar exámenes anteriores', settings: 'Ajustes',
  preferences: 'Preferencias', billing: 'Suscripción y pago', privacy: 'Privacidad', guide: 'Manual del portal',
  language: 'Idioma de la interfaz', languageNote: 'Las preguntas, las convocatorias y los materiales de esta versión están en portugués.',
  theme: 'Tema del portal', light: 'Tema claro', dark: 'Tema oscuro', status: 'Estado de la suscripción', preview: 'Vista previa · suscripción inactiva',
  trial: 'Periodo de prueba', trialStatus: days => `${days} días gratis · sin iniciar`,
  price: 'Cuota prevista', perMonth: 'al mes', renewal: 'Próxima renovación', noneScheduled: 'Sin renovación programada',
  payment: 'Forma de pago', noneRegistered: 'Sin forma de pago registrada', offer: 'Ver la oferta de Trilha da Prova',
  methods: 'Formas de pago', refunds: 'Cancelación y reembolsos', privacyPolicy: 'Política de privacidad',
  cookies: 'Política de cookies', terms: 'Condiciones de uso', delete: 'Borrar los datos personales de este navegador',
  confirm: '¿Quieres borrar los datos personales del perfil en este navegador?', removed: 'Datos personales borrados.',
  storage: 'Esta versión guarda los datos en este navegador. Puedes borrar aquí los datos personales de tu perfil.',
  help: [
    ['Organiza el estudio', 'Elige el examen, los días de estudio y el tiempo disponible en el plan. El perfil guarda tus datos personales.'],
    ['Registra las actividades', 'Anota el tiempo y los temas en la agenda. Añade simulacros y versiones de redacción desde sus pantallas o regístralos manualmente.'],
    ['Practica y repasa', 'Elige el número de preguntas y usa el cronómetro si quieres. Consulta las soluciones al terminar.'],
    ['Escribe en el cuaderno', 'Pulsa Escolher tema para elegir el tema. Usa Aa para dar formato al texto y Mais opções para añadir hojas o imprimir. Pulsa Terminei para revisar tu texto o pedir una corrección. En Meus textos puedes recuperar tus borradores y versiones guardadas.'],
    ['Consulta los documentos', 'Abre exámenes y plantillas de respuestas en la búsqueda. Consulta Noticias y avisos para ver los cambios oficiales.'],
  ],
}

const esLatam: typeof pt = {
  ...esES, track: 'Tu ruta', searchMenu: 'Búsqueda de concursos y exámenes', sisu: 'Carreras del Sisu', contests: 'Buscar concursos públicos',
  settings: 'Configuración', languageNote: 'Las preguntas, los avisos oficiales y los materiales de esta versión están en portugués.',
  price: 'Mensualidad prevista', payment: 'Método de pago', noneRegistered: 'Sin método de pago registrado',
  methods: 'Métodos de pago', refunds: 'Cancelación y devoluciones', terms: 'Términos de uso',
  help: [...esES.help.slice(0, -1), ['Consulta los documentos', 'Abre exámenes y claves de respuestas en la búsqueda. Consulta Noticias y avisos para ver los cambios oficiales.']],
}

export const portalText = { 'pt-BR': pt, en, 'es-ES': esES, 'es-419': esLatam }
