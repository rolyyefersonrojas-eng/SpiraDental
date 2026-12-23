// TODOS los textos, enlaces y contactos de la landing viven aquí.
export const SITE_URL = 'https://spiradental.spiratech.pe';

const email = 'info@spiratech.pe';
const whatsappNumber = '51926652223';
const phoneDisplay = '+51 921 510 701';
const phoneHref = 'tel:+51921510701';

const formBody = [
  'Clínica / consultorio:',
  'Cargo:',
  'Nombre:',
  'Teléfono:',
  'Número aproximado de pacientes al mes:',
].join('\n');

const mailto = (subject: string): string =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formBody)}`;

export const links = {
  demo: mailto('Demostración Spira Dental'),
  ficha: mailto('Ficha técnica Spira Dental'),
  whatsapp: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hola, quisiera una demostración de Spira Dental')}`,
  phone: phoneHref,
  email: `mailto:${email}`,
  facebook: 'https://www.facebook.com/spiratech/',
  spiraGrados: 'https://spiragrados.spiratech.pe',
  certiSpira: 'https://certispira.spiratech.pe',
};

export const company = {
  name: 'SPIRA TECH S.A.C.S.',
  ruc: '20616036603',
  address: 'Jr. Otto Valladares Mz. I2 Lt. 8A, Ayacucho, Perú',
  email,
  phone: phoneDisplay,
  whatsapp: '+51 926 652 223',
};

export const seo = {
  title: 'Spira Dental | Software para Clínicas Dentales en Perú',
  description:
    'Agenda citas por WhatsApp, historias clínicas, cuotas y cierre de caja diario en un solo sistema. Solicite su demo gratuita.',
  keywords:
    'software para clínicas dentales, sistema de gestión odontológica, software dental Perú, agenda de citas dental, historia clínica dental digital, programa para consultorio dental, Spira Dental, Spira Tech',
  ogImage: '/og-image.png',
  ogImageAlt: 'Spira Dental: software para clínicas dentales en Perú',
};

export const nav = {
  brand: 'Spira Dental',
  brandSub: 'Gestión inteligente dental',
  backedBy: 'un producto de Spira Tech',
  items: [
    { label: 'Beneficios', href: '#beneficios' },
    { label: 'Cómo trabajamos', href: '#como-trabajamos' },
    { label: 'Para su clínica', href: '#para-su-clinica' },
    { label: 'Preguntas', href: '#preguntas' },
  ],
  cta: 'Solicitar demostración gratuita',
  ctaShort: 'Solicitar demo gratuita',
  openMenu: 'Abrir menú',
  closeMenu: 'Cerrar menú',
};

export const hero = {
  eyebrow: 'GESTIÓN CLÍNICA Y FINANCIERA PARA CLÍNICAS DENTALES',
  title: 'Gestión dental sin papeleo: de la cita al cierre de caja, en un solo sistema.',
  text: 'Spira Dental ordena la operación de su clínica dental: agenda citas, historias clínicas, planes de tratamiento por cuotas, cobros y cierre de caja diario, todo en tiempo real.',
  primary: 'Solicitar demostración gratuita',
  secondary: 'Solicitar ficha técnica',
  trust: ['Empresa peruana', 'Datos protegidos', 'Soporte cercano'],
  visualAlt: 'Ilustración de una clínica dental con agenda, caja y cuotas ordenadas',
  cards: {
    agenda: { title: 'Citas de hoy', note: 'Sin cruces de horarios' },
    whatsapp: { title: 'Reserva por WhatsApp', note: 'Disponible 24/7' },
    caja: { title: 'Caja cuadrada', note: 'Saldo esperado = físico' },
    cuotas: { title: 'Cuotas al día', note: 'Todo bajo control' },
  },
};

export const problem = {
  eyebrow: 'EL PROBLEMA',
  title: '¿Su clínica dental todavía vive entre cuadernos y WhatsApp?',
  text: 'Cuando la operación depende del papel y la memoria, el dinero y los pacientes se pierden en silencio.',
  items: [
    { icon: 'lucide:notebook-pen', title: 'Agenda en cuadernos y WhatsApp', text: 'Citas duplicadas y pacientes que se pierden.' },
    { icon: 'lucide:file-stack', title: 'Historias clínicas en papel', text: 'Búsquedas eternas y archiveros llenos.' },
    { icon: 'lucide:hand-coins', title: 'Tratamientos por cuotas sin control', text: 'No se sabe con certeza cuánto falta cobrar.' },
    { icon: 'lucide:receipt', title: 'Caja con descuadres y cobros sin registro', text: 'Cierres de caja que no cuadran.' },
  ],
};

export const beforeAfter = {
  eyebrow: 'ANTES Y DESPUÉS',
  title: 'De un consultorio desordenado a una clínica controlada',
  beforeLabel: 'Antes',
  afterLabel: 'Con Spira Dental',
  rows: [
    { before: 'Citas anotadas en cuaderno', after: 'Agenda ordenada y reservas 24/7 desde WhatsApp' },
    { before: 'Historias en archiveros físicos', after: 'Ficha clínica digital A4 en segundos' },
    { before: 'Cuotas cobradas de memoria', after: 'Planes de tratamiento y cuotas bajo control' },
    { before: 'Caja sin saber si cuadra', after: 'Apertura, arqueo y cierre con saldo exacto' },
  ],
};

export const benefits = {
  eyebrow: 'BENEFICIOS',
  title: 'Software para clínicas dentales que ordena su agenda, sus historias y su caja',
  items: [
    { icon: 'lucide:calendar-check', title: 'Agenda inteligente y reservas 24/7', text: 'Sus pacientes solicitan citas desde un enlace de WhatsApp y llegan directo a su calendario, sin cruces de horarios.' },
    { icon: 'lucide:file-text', title: 'Historia clínica digital lista para imprimir', text: 'Ficha clínica oficial A4, ordenada por paciente, sin archiveros físicos ni búsquedas eternas.' },
    { icon: 'lucide:wallet-cards', title: 'Tratamientos por cuotas bajo control', text: 'Gestione planes de tratamiento financiados y sepa exactamente cuánto falta cobrar a cada paciente.' },
    { icon: 'lucide:shield-check', title: 'Caja a prueba de errores', text: 'Apertura, ingresos, egresos y arqueo diario; el sistema bloquea cobros si la caja está cerrada.' },
    { icon: 'lucide:chart-no-axes-combined', title: 'Control total en tiempo real', text: 'Vea en una sola pantalla citas del día, pacientes nuevos, ingresos, egresos y balance mensual.' },
    { icon: 'lucide:sliders-horizontal', title: 'Equipo y servicios configurados a su medida', text: 'Roles de personal, límite de citas simultáneas y catálogo de servicios con precios base.' },
  ],
};

export const audiences = {
  eyebrow: 'PARA CADA ÁREA',
  title: 'Un sistema de gestión odontológica para cada persona de su equipo',
  items: [
    { icon: 'lucide:stethoscope', role: 'Odontólogo / Dueño', text: 'Sepa exactamente cuánto entra y sale de su clínica, todos los días.' },
    { icon: 'lucide:calendar-clock', role: 'Recepción / Administración', text: 'Agende sin cruces, confirme citas y cobre sin ir a otro sistema.' },
    { icon: 'lucide:calculator', role: 'Encargado de caja', text: 'Cierre su caja con el saldo esperado y el físico cuadrados, sin diferencias.' },
    { icon: 'lucide:clipboard-list', role: 'Personal clínico', text: 'Encuentre la historia clínica del paciente en segundos y regístrela sin papeles.' },
  ],
};

export const howWeWork = {
  eyebrow: 'CÓMO TRABAJAMOS',
  title: 'Cómo implementamos Spira Dental en su clínica dental',
  steps: [
    { title: 'Demostración gratuita', text: 'Conversamos 30 minutos, sin compromiso, sobre cómo trabaja su clínica.' },
    { title: 'Propuesta adaptada', text: 'Preparamos una propuesta según su operación y su cantidad de profesionales.' },
    { title: 'Implementación y capacitación', text: 'Configuramos el sistema y capacitamos a su equipo.' },
    { title: 'Acompañamiento y soporte', text: 'Seguimos a su lado con soporte cercano cuando lo necesite.' },
  ],
};

export const trust = {
  eyebrow: 'CONFIANZA',
  title: 'Respaldado por una empresa peruana formal',
  text: 'Spira Dental es un producto de Spira Tech, empresa peruana que conoce la operación real de las clínicas dentales del país: moneda en Soles, DNI y RUC.',
  items: [
    { icon: 'lucide:flag', title: 'Empresa peruana', text: 'Conocemos la operación real de las clínicas dentales del país.' },
    { icon: 'lucide:workflow', title: 'Se adapta a su flujo de trabajo', text: 'Configuramos el sistema a la medida de su consultorio o clínica.' },
    { icon: 'lucide:lock-keyhole', title: 'Información protegida', text: 'La información de cada clínica es privada y está resguardada.' },
    { icon: 'lucide:headset', title: 'Soporte cercano', text: 'Implementación acompañada, capacitación y soporte.' },
  ],
  legalLabel: 'Razón social',
  rucLabel: 'RUC',
  addressLabel: 'Domicilio',
};

export const family = {
  eyebrow: 'FAMILIA SPIRA TECH',
  title: 'Spira Dental forma parte de la familia Spira Tech',
  text: 'Soluciones peruanas para organizaciones que quieren trabajar con orden y tranquilidad.',
  linkLabel: 'Conocer más',
  items: [
    { name: 'SpiraGrados', text: 'Grados y títulos universitarios.', href: links.spiraGrados },
    { name: 'CertiSpira', text: 'Certificados y constancias verificables.', href: links.certiSpira },
  ],
};

export const faq = {
  eyebrow: 'PREGUNTAS FRECUENTES',
  title: 'Preguntas frecuentes sobre el software dental Spira Dental',
  items: [
    { q: '¿Se adapta a mi consultorio o clínica?', a: 'Sí. Configuramos servicios, horarios, personal y límites de citas según su operación.' },
    { q: '¿Puedo compartir un enlace para que mis pacientes reserven?', a: 'Sí. Tendrá un enlace de reservas para enviar por WhatsApp.' },
    { q: '¿Cómo funciona el control de caja?', a: 'Usted abre caja con un fondo inicial; el sistema registra ingresos y egresos y bloquea cobros si la caja está cerrada.' },
    { q: '¿Puedo gestionar tratamientos por cuotas?', a: 'Sí. Puede registrar contratos o planes y hacer seguimiento de cuotas.' },
    { q: '¿Incluye historias clínicas?', a: 'Sí. Ficha clínica digital lista para imprimir en formato A4.' },
    { q: '¿Incluye capacitación y soporte?', a: 'Sí.' },
  ],
};

export const finalCta = {
  title: 'Agende una demostración gratuita y sin compromiso para su clínica dental',
  text: 'Elija el medio que prefiera. Le respondemos con cercanía.',
  emailLabel: 'Escribir por correo',
  whatsappLabel: 'Escribir por WhatsApp',
  phoneLabel: 'Llamar por teléfono',
};

export const footer = {
  productsTitle: 'Productos Spira Tech',
  products: [
    { name: 'Spira Dental', href: '/' },
    { name: 'SpiraGrados', href: links.spiraGrados },
    { name: 'CertiSpira', href: links.certiSpira },
  ],
  privacy: 'Política de privacidad',
  rights: 'Todos los derechos reservados.',
  year: 2026,
  facebook: 'Facebook de Spira Tech',
};

export const privacyPage = {
  title: 'Política de privacidad | Spira Dental',
  description: 'Política de privacidad de Spira Dental, producto de Spira Tech S.A.C.S.',
  h1: 'Política de privacidad',
  updated: 'Borrador pendiente de revisión legal.',
  blocks: [
    { h: 'Datos que recopilamos', p: 'Cuando usted solicita una demostración o una ficha técnica por correo, WhatsApp o teléfono, recibimos los datos que decida compartirnos: nombre, cargo, clínica, teléfono y número aproximado de pacientes al mes.' },
    { h: 'Para qué los usamos', p: 'Usamos esos datos únicamente para responder su solicitud, coordinar la demostración y enviarle la información comercial que pidió.' },
    { h: 'Protección y contacto', p: `Tratamos su información con reserva. Para consultas o para solicitar su eliminación, escríbanos a ${email}.` },
  ],
  back: 'Volver al inicio',
};

export const notFound = {
  title: 'Página no encontrada | Spira Dental',
  h1: 'No encontramos esta página',
  text: 'Es posible que el enlace haya cambiado. Volvamos al inicio.',
  cta: 'Ir al inicio',
};

export const visual = {
  /** Etiquetas de accesibilidad de la ilustración */
  halo: 'Diente estilizado',
};