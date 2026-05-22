import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  Eye,
  Gauge,
  MousePointerClick,
  Newspaper,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

const periodInfo = {
  current: "15 — 21 may 2026",
  previous: "8 — 14 may 2026",
  label: "Confidencial · Reporte semanal #3",
};

const summaryKpis = [
  {
    label: "Usuarios nuevos",
    value: "503",
    previous: "361",
    change: "+39,3%",
    direction: "up",
    note: "más audiencia nueva",
  },
  {
    label: "Usuarios activos",
    value: "553",
    previous: "403",
    change: "+37,2%",
    direction: "up",
    note: "mayor alcance real",
  },
  {
    label: "Sesiones",
    value: "1.002",
    previous: "803",
    change: "+24,8%",
    direction: "up",
    note: "más visitas al sitio",
  },
  {
    label: "Vistas",
    value: "2.918",
    previous: "2.560",
    change: "+14%",
    direction: "up",
    note: "más consumo total",
  },
  {
    label: "Interacción",
    value: "44,21%",
    previous: "50,81%",
    change: "-6,6 pts",
    direction: "down",
    note: "menor calidad proporcional",
  },
  {
    label: "Eventos registrados",
    value: "10.766",
    previous: "8.240",
    change: "+30,7%",
    direction: "up",
    note: "más actividad total",
  },
];

const peakKpis = [
  { label: "Vistas", value: "591", note: "pico diario" },
  { label: "Sesiones", value: "329", note: "32,8% del total semanal" },
  { label: "Usuarios activos", value: "242", note: "mayor alcance del período" },
  { label: "t.co / referral", value: "214", note: "sesiones desde X/Twitter" },
];

const seoKpis = [
  { label: "Clics desde Google", value: "63", note: "tráfico orgánico" },
  { label: "Impresiones", value: "1.095", note: "visibilidad en resultados" },
  { label: "CTR", value: "5,75%", note: "clics sobre impresiones" },
  { label: "Posición media", value: "8,58", note: "primera página / zona competitiva" },
];

const eventKpis = [
  { label: "Eventos registrados", value: "11.562", note: "actividad GA4 total" },
  { label: "Eventos por sesión", value: "10,31", note: "acciones promedio" },
  { label: "Scroll registrado", value: "508", note: "209 usuarios" },
  { label: "Sesiones con interacción", value: "443", note: "lectura + actividad" },
];

const thisWeekCards = [
  {
    icon: TrendingUp,
    title: "Creció la audiencia",
    text: "Subieron usuarios nuevos, activos, sesiones, vistas y eventos totales frente a la semana anterior.",
  },
  {
    icon: AlertTriangle,
    title: "Bajó la calidad proporcional",
    text: "El tráfico creció más rápido que las sesiones con interacción: más entrada, pero menos profundidad relativa.",
  },
  {
    icon: Zap,
    title: "X/Twitter explicó el pico",
    text: "El 18M, t.co / referral concentró el mayor volumen de sesiones y marcó el punto alto de la semana.",
  },
  {
    icon: Target,
    title: "Monteoliva/Médicus fue la nota de alcance",
    text: "Funcionó como principal puerta de entrada y trajo una base fuerte de usuarios nuevos.",
  },
  {
    icon: MousePointerClick,
    title: "La Home sostuvo la navegación",
    text: "La portada volvió a funcionar como núcleo de recorrido, permanencia, eventos y vistas por sesión.",
  },
];

const reachNotes = [
  {
    title: "Sospechas: Monteoliva en la mira por la millonaria adjudicación a Médicus",
    badge: "Mayor alcance",
    metric: "413 vistas · 335 sesiones",
    insight: "Fue la principal puerta de entrada del período y explicó buena parte del pico del 18M.",
    action: "Abrir un sistema en relación a <<Médicus>>, salud, adjudicaciones y fuerzas de seguridad para aumentar navegación posterior.",
    category: "Salud y poder",
    image: "/images/medicus-sospechas.jpg",
  },
  {
    title: "Lugones y Stivelman: la trama oscura detrás de los negocios en la salud",
    badge: "Tracción reciente",
    metric: "94 vistas · 70 sesiones",
    insight: "Publicada el 21/05, mostró tráfico inicial fuerte pero todavía necesita más horas de lectura para cerrar diagnóstico.",
    action: "Monitorear 24/48 horas y conectar con <<Médicus>> / salud / Estado.",
    category: "Salud y negocios",
    image: "/images/stivelman-lugones.jpg",
  },
  {
    title: "Trump suma al CEO de Nvidia en su visita a China",
    badge: "Arrastre",
    metric: "66 vistas · 07:20 duración",
    insight: "Nota del 13/05 que sostuvo lectura durante el período, con buena permanencia relativa.",
    action: "Revisar si conviene recircular cuando IA, China o Nvidia vuelvan a entrar en agenda.",
    category: "Internacional",
    image: "/images/trump-suma.jpg",
  },
  {
    title: "Una denuncia explosiva apunta contra Elena Cristina Nolasco Highton por vuelos privados con Toviggino",
    badge: "Entrada inicial",
    metric: "44 vistas · 36 sesiones",
    insight: "Publicada el 21/05, tuvo buen volumen inicial, aunque presenta señales de medición a revisar.",
    action: "No cerrarla como bajo rendimiento: observar scroll, interacción y recirculación en las próximas 24/48 horas.",
    category: "Judiciales",
    image: "/images/denuncia-explosiva.jpg",
  },
  {
    title: "Fesintras activa un paro y desafía al Gobierno de Javier Milei por la salud",
    badge: "Volumen relativo",
    metric: "38 vistas · 32 sesiones",
    insight: "Entró al ranking por volumen, pero mostró menor profundidad e interacción que otras notas del período.",
    action: "Mejorar contexto, primer scroll y enlaces a otras notas de salud y conflicto gremial.",
    category: "Salud / gremiales",
    image: "/images/fesintras-paro.jpg",
  },
];

const depthNotes = [
  {
    title: "AFA bajo presión: la causa que incomoda a Toviggino",
    badge: "Mejor lectura",
    metric: "93,33% interacción · 06:42",
    insight: "Alta interacción, buena duración y excelente rendimiento orgánico con bajo volumen de impresiones.",
    action: "Recircular si el tema AFA / Toviggino vuelve a agenda y enlazar con notas judiciales relacionadas.",
    category: "Judiciales / AFA",
    image: "/images/afa-toviggino.jpg",
  },
  {
    title: "El negocio del fin del mundo: Gustavo Elías y Sergio Massa en la mira por el control del puerto",
    badge: "Lectura + SEO",
    metric: "77,27% interacción · 18,42% CTR",
    insight: "No lideró en volumen, pero combinó interacción, permanencia y buen rendimiento en Search Console.",
    action: "Actualizar o recircular como pieza de investigación con vida útil orgánica.",
    category: "Política y negocios",
    image: "/images/negocio-fin-mundo-massa.jpg",
  },
  {
    title: "Alberto Fernández trató de cipayo a Milei y defendió a la periodista Débora Plager",
    badge: "Buena permanencia",
    metric: "71,43% interacción · 04:16",
    insight: "Tuvo escala chica pero una lectura cualitativamente sólida: interacción, duración y eventos por sesión.",
    action: "Aprovecharlo como contenido político de recirculación cuando reaparezcan cruces entre expresidentes y Milei.",
    category: "Política",
    image: "/images/alberto-cipayo.jpg",
  },
  {
    title: "La empresa Dota vinculada a la familia Milei es la empresa de transporte que más subsidios recibe",
    badge: "Buena lectura",
    metric: "63,64% interacción · 04:55",
    insight: "Mostró permanencia y además aparece como oportunidad SEO por impresiones con bajo CTR.",
    action: "Optimizar título SEO y conectar con subsidios, transporte y familia Milei.",
    category: "Transporte / subsidios",
    image: "/images/dota-milei.jpg",
  },
  {
    title: "Fred Machado cerró un acuerdo de culpabilidad en Texas y Milei quedó expuesto",
    badge: "Lectura en escala chica",
    metric: "72,22% interacción · 03:10",
    insight: "No fue masiva, pero tuvo buena interacción y lectura relativa dentro del grupo de notas políticas/judiciales.",
    action: "Mantenerla enlazada si el caso Fred Machado vuelve a generar agenda judicial o política.",
    category: "Judiciales",
    image: "/images/fred-machado-texas.jpg",
  },
];

const entryPages = [
  {
    title: "Sospechas: Monteoliva en la mira por la millonaria adjudicación a Médicus",
    badge: "Puerta principal",
    metric: "335 sesiones · 249 usuarios",
    insight: "Fue la mayor puerta de entrada del período y concentró una parte central del pico del 18M.",
    action: "Transformar esa entrada en recorrido: relacionados, notas satélite y enlaces internos arriba del primer scroll.",
    category: "Entrada editorial",
    image: "/images/medicus-sospechas.jpg",
  },
  {
    title: "Home / Confidencial.ar",
    badge: "Nodo central",
    metric: "1.673 vistas · 29:18 duración",
    insight: "La portada no solo recibió tráfico: sostuvo navegación, eventos, scroll y casi 8 vistas por sesión.",
    action: "Cuidar jerarquía, módulos internos y orden visual: la Home distribuye el recorrido.",
    category: "Home",
    image: "/images/confidencial-home.jpg",
  },
  {
    title: "Lugones y Stivelman: la trama oscura detrás de los negocios en la salud",
    badge: "Entrada reciente",
    metric: "70 sesiones · 57 usuarios",
    insight: "Aparece como puerta de entrada nueva, con scroll registrado pese a una interacción inicial baja.",
    action: "Monitorear evolución y reforzar enlaces al area de salud y adjudicaciones.",
    category: "Salud y negocios",
    image: "/images/stivelman-lugones.jpg",
  },
  {
    title: "Trump suma al CEO de Nvidia en su visita a China",
    badge: "Entrada por arrastre",
    metric: "43 sesiones · 07:20 duración",
    insight: "Publicada antes del período, siguió trayendo navegación con buena permanencia.",
    action: "Recircular cuando IA, China o Nvidia vuelvan a estar en tendencia.",
    category: "Internacional",
    image: "/images/denuncia-explosiva.jpg",
  },
  {
    title: "Una denuncia explosiva apunta contra Highton por vuelos privados con Toviggino",
    badge: "Entrada inicial",
    metric: "36 sesiones · 28 usuarios",
    insight: "Tuvo buen ingreso para ser del 21/05, pero todavía requiere más tiempo para evaluar profundidad real.",
    action: "Revisar medición, scroll y comportamiento posterior antes de clasificarla como baja interacción.",
    category: "Judiciales",
    image: "/images/denuncia-explosiva.jpg",
  },
];

const balanceNotes = [
  {
    title: "El negocio del fin del mundo: Gustavo Elías y Sergio Massa en la mira por el control del puerto",
    badge: "Mejor equilibrio",
    metric: "77,27% interacción · posición 4,47",
    insight: "Combina lectura, eventos, SEO y vida útil: una de las piezas más sanas del período.",
    action: "Usarla como base para una línea sobre negocios portuarios, política y control estatal.",
    category: "Política y negocios",
    image: "/images/negocio-fin-mundo-massa.jpg",
  },
  {
    title: "AFA bajo presión: la causa que incomoda a Toviggino",
    badge: "SEO + lectura",
    metric: "93,33% interacción · posición 2,22",
    insight: "Bajo volumen, pero excelente calidad relativa: alta interacción, duración y conversión orgánica.",
    action: "Recircular ante cualquier novedad sobre AFA, Toviggino o la causa judicial.",
    category: "Judiciales / AFA",
    image: "/images/afa-toviggino.jpg",
  },
  {
    title: "Alberto Fernández trató de cipayo a Milei y defendió a Débora Plager",
    badge: "Equilibrio político",
    metric: "71,43% interacción · 04:16",
    insight: "Una nota chica, pero con buena combinación de interacción, duración y eventos por sesión.",
    action: "Conectarla con cruces políticos, archivo Milei / Alberto y agenda mediática.",
    category: "Política",
    image: "/images/alberto-cipayo.jpg",
  },
  {
    title: "La empresa Dota vinculada a la familia Milei es la empresa de transporte que más subsidios recibe",
    badge: "SEO potencial",
    metric: "63,64% interacción · 51 impresiones",
    insight: "Tiene buena lectura relativa y oportunidad de mejorar CTR desde Google.",
    action: "Optimizar snippet y reforzar enlaces internos sobre subsidios y transporte.",
    category: "Transporte / subsidios",
    image: "/images/dota-milei.jpg",
  },
  {
    title: "Manuel Quintar, el Tesla VIP y las dudas sobre un patrimonio millonario",
    badge: "Lectura intensa",
    metric: "62,5% interacción · 09:36",
    insight: "Bajo volumen, pero señales de profundidad muy altas en duración, eventos y vistas por sesión.",
    action: "Recircular como pieza de patrimonio, privilegios y política provincial.",
    category: "Política / patrimonio",
    image: "/images/manuel-quintar.jpg",
  },
];

const adjustmentNotes = [
  {
    title: "Sospechas: Monteoliva en la mira por la millonaria adjudicación a Médicus",
    badge: "Prioridad",
    metric: "335 sesiones · 1,26 vistas/sesión",
    insight: "No fue tráfico vacío: tuvo scroll y lectura. Pero no derivó suficiente navegación posterior.",
    action: "Agregar enlaces visibles hacia notas relacionadas y construir un sistema alrededor de Médicus / salud / adjudicaciones.",
    category: "Ajuste editorial",
    image: "/images/medicus-sospechas.jpg",
  },
  {
    title: "Lugones y Stivelman: la trama oscura detrás de los negocios en la salud",
    badge: "Monitorear",
    metric: "70 sesiones · 1,43% interacción",
    insight: "Muy reciente: el bajo engagement no alcanza todavía para cerrar diagnóstico, pero requiere seguimiento.",
    action: "Revisar primer scroll, titulares internos y enlaces alrededor de salud.",
    category: "Ajuste editorial",
    image: "/images/stivelman-lugones.jpg",
  },
  {
    title: "Fesintras activa un paro y desafía al Gobierno de Javier Milei por la salud",
    badge: "Baja profundidad",
    metric: "25% interacción · 1,19 vistas/sesión",
    insight: "Entró al ranking por volumen relativo, pero no generó suficiente continuidad de lectura.",
    action: "Sumar contexto, relacionados gremiales y lectura de conflicto sanitario.",
    category: "Salud / gremiales",
    image: "/images/fesintras-paro.jpg",
  },
  {
    title: "La Hidrovía de los Caputo: denuncian una licitación dibujada por USD 7.000 millones",
    badge: "Reciente",
    metric: "0% interacción · 02:46 duración",
    insight: "Publicada el 21/05: aparece con señales contradictorias entre interacción, duración y eventos.",
    action: "No cerrarla todavía: revisar comportamiento en 24/48 horas y validar medición.",
    category: "Ajuste editorial",
    image: "/images/hidrovia-caputo-denuncia-penal.jpg",
  },
  {
    title: "Google acelera su IA: del buscador al nuevo sistema de vigilancia inteligente",
    badge: "Tema potente",
    metric: "0% interacción · 03:47 duración",
    insight: "Muy reciente y con señales de scroll: puede necesitar más tiempo y mejor distribución.",
    action: "Recircular con enfoque geopolítico/tecnológico y revisar enlaces internos.",
    category: "Tecnología",
    image: "/images/google-demis.jpg",
  },
];

const seoNotes = [
  {
    title: "Home / Confidencial.ar",
    badge: "Alta visibilidad",
    metric: "389 impresiones · 3,34% CTR",
    insight: "La Home fue la página más visible en Google, pero todavía convierte poco en clics.",
    action: "Optimizar title, meta description y propuesta de valor de marca.",
    category: "Oportunidad SEO",
    image: "/images/confidencial-home.jpg",
  },
  {
    title: "Médicus / salud / adjudicaciones",
    badge: "Potencial de escala",
    metric: "Medicus fuerzas de seguridad · 33,33% CTR",
    insight: "El tema combinó tracción social, consultas orgánicas y varias notas relacionadas.",
    action: "Crear enlaces internos, actualizar piezas y producir seguimientos orientados a búsqueda.",
    category: "Salud y poder",
    image: "/images/medicus-fuerzas-seguridad.jpg",
  },
  {
    title: "La empresa Dota vinculada a la familia Milei es la empresa de transporte que más subsidios recibe",
    badge: "CTR mejorable",
    metric: "51 impresiones · 1,96% CTR",
    insight: "Google ya la muestra, pero pocos usuarios hacen clic: oportunidad clara de snippet.",
    action: "Revisar título SEO, bajada y promesa informativa en resultados.",
    category: "Transporte / subsidios",
    image: "/images/dota-milei.jpg",
  },
  {
    title: "El negocio del fin del mundo: Gustavo Elías y Sergio Massa en la mira por el control del puerto",
    badge: "Buen rendimiento",
    metric: "18,42% CTR · posición 4,47",
    insight: "Una de las mejores señales SEO del período: buen CTR y buena posición media.",
    action: "Actualizar, enlazar y sostener como contenido con vida útil orgánica.",
    category: "Política y negocios",
    image: "/images/negocio-fin-mundo-massa.jpg",
  },
  {
    title: "AFA bajo presión: la causa que incomoda a Toviggino",
    badge: "Alta conversión",
    metric: "55,56% CTR · posición 2,22",
    insight: "Poco volumen, pero excelente conversión desde Google.",
    action: "Aprovechar el posicionamiento si el caso escala o vuelve a circular.",
    category: "Judiciales / AFA",
    image: "/images/afa-toviggino.jpg",
  },
];

const tabs = [
  { id: "reach", label: "Más alcance", items: reachNotes, icon: Eye },
  { id: "depth", label: "Mejor lectura", items: depthNotes, icon: Sparkles },
  { id: "entry", label: "Puertas de entrada", items: entryPages, icon: MousePointerClick },
  { id: "balance", label: "Mejor equilibrio", items: balanceNotes, icon: Gauge },
  { id: "adjustment", label: "Ajuste editorial", items: adjustmentNotes, icon: AlertTriangle },
  { id: "seo", label: "Oportunidades SEO", items: seoNotes, icon: Search },
];

const tabDescriptions = {
  reach:
    "Acá aparecen las notas que hicieron más ruido en volumen. No significa que sean las mejores lecturas: significa que lograron entrar en circulación y abrir una puerta.",
  depth:
    "Estas notas no ganan por cantidad sino por atención. Son las piezas donde el lector parece haber encontrado más motivo para quedarse.",
  entry:
    "Estas páginas muestran por dónde entra la audiencia. Una nota puede atraer tráfico; la Home puede distribuirlo y convertirlo en recorrido.",
  balance:
    "Acá están las notas más equilibradas: no dependen de una sola métrica. Tienen algo de llegada, lectura, eventos, scroll o señales SEO.",
  adjustment:
    "Estas notas no fallaron necesariamente: dejaron una pregunta. Atrajeron o circularon, pero podrían convertir mejor esa visita en lectura, recorrido o continuidad.",
  seo:
    "Estas páginas muestran dónde Google ya abrió una ventana. Algunas necesitan mejorar el clic; otras pueden crecer si se las actualiza, enlaza o convierte en serie.",
};

function TrendPill({ direction, change }) {
  const isUp = direction === "up";
  const Icon = isUp ? ArrowUpRight : ArrowDownRight;

  return (
    <span
      className={`mt-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
        isUp ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"
      }`}
    >
      <Icon className="h-3.5 w-3.5" />
      {change} vs semana anterior
    </span>
  );
}

function KpiCard({ kpi }) {
  return (
    <div className="min-w-[72vw] snap-start rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm sm:min-w-[240px] lg:min-w-0 lg:flex-1">
      <p className="text-sm text-zinc-500">{kpi.label}</p>
      <p className="mt-2 text-3xl font-black text-zinc-950">{kpi.value}</p>
      {kpi.change && <TrendPill direction={kpi.direction} change={kpi.change} />}
      {kpi.previous && <p className="mt-2 text-xs text-zinc-400">Semana anterior: {kpi.previous}</p>}
      <p className="mt-1 text-xs text-zinc-500">{kpi.note}</p>
    </div>
  );
}

function MiniKpi({ item }) {
  return (
    <div className="rounded-2xl bg-zinc-50 p-4">
      <p className="text-xs text-zinc-500">{item.label}</p>
      <p className="mt-1 text-2xl font-black">{item.value}</p>
      <p className="text-xs text-zinc-400">{item.note}</p>
    </div>
  );
}

function NoteCard({ item, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="min-w-[76vw] snap-start rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:min-w-[320px] sm:max-w-[340px]"
    >
      <div className="relative mb-4 h-44 overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-900 via-zinc-700 to-red-900 text-white">
        {item.image && (
          <img
            src={item.image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/5" />
        <div className="relative z-10 flex h-full items-end p-4">
          <div>
            <span className="mb-2 inline-flex rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur">
              {item.category}
            </span>
            <p className="text-sm font-bold leading-tight">{item.title}</p>
          </div>
        </div>
      </div>
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-800">
          {item.badge}
        </span>
        <ArrowUpRight className="h-4 w-4 text-zinc-400" />
      </div>
      <h3 className="text-lg font-bold leading-tight text-zinc-950">{item.metric}</h3>
      <p className="mt-3 text-sm leading-relaxed text-zinc-600">{item.insight}</p>
      <div className="mt-4 rounded-2xl bg-zinc-50 p-3 text-sm text-zinc-700">
        <span className="font-semibold text-zinc-950">Qué hacer: </span>
        {item.action}
      </div>
    </motion.article>
  );
}

function InsightCard({ icon: Icon, title, text }) {
  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="mb-4 inline-flex rounded-2xl bg-zinc-950 p-3 text-white">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-xl font-bold text-zinc-950">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-zinc-600">{text}</p>
    </div>
  );
}

export default function ConfidencialLanding() {
  const [activeTab, setActiveTab] = useState("reach");
  const active = tabs.find((tab) => tab.id === activeTab) || tabs[0];

  return (
    <main className="min-h-screen bg-[#f4f1ea] text-zinc-950">
      <section className="relative overflow-hidden border-b border-zinc-200 bg-white">
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-red-200/50 blur-3xl" />
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-700">
              <Newspaper className="h-4 w-4" />
              {periodInfo.label} · {periodInfo.current}
            </div>
            <h1 className="max-w-4xl text-4xl font-black leading-[0.95] tracking-tight text-zinc-950 sm:text-5xl md:text-7xl">
              Informe de rendimiento digital
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-xl">
              Una lectura editorial de la semana: más alcance, un pico social claro y una oportunidad central para convertir entrada en navegación profunda.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#hallazgos"
                className="inline-flex justify-center rounded-full bg-zinc-950 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-zinc-900/10"
              >
                Ver hallazgos
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            className="rounded-[2rem] border border-zinc-200 bg-zinc-950 p-5 text-white shadow-2xl"
          >
            <div className="rounded-3xl bg-white p-5 text-zinc-950">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                <div>
                  <p className="text-sm text-zinc-500">Resumen ejecutivo</p>
                  <h2 className="text-2xl font-black">Más volumen, menor profundidad proporcional</h2>
                </div>
                <BarChart3 className="h-7 w-7 text-red-600" />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {summaryKpis.slice(0, 4).map((kpi) => (
                  <MiniKpi key={kpi.label} item={kpi} />
                ))}
              </div>
              <div className="mt-5 rounded-2xl bg-red-50 p-4 text-sm leading-relaxed text-red-950">
                La semana creció por tráfico social, especialmente desde X/Twitter. El desafío es transformar ese alcance en más lectura y recorrido interno.
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">
        <div className="mb-5">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-700">
            Indicadores generales
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            Resumen comparativo del período
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-600">
            Semana analizada: <strong>{periodInfo.current}</strong>. Base de comparación: <strong>{periodInfo.previous}</strong>. La lectura no busca solo decir si “subió” o “bajó”, sino entender qué cambió en volumen y calidad.
          </p>
        </div>

        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scroll-smooth overscroll-x-contain">
          {summaryKpis.map((kpi) => (
            <KpiCard key={kpi.label} kpi={kpi} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-700">Pico del 18M</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">El día que explicó la semana</h2>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-600 md:text-base">
                El mayor movimiento del período no fue orgánico: fue social. X/Twitter impulsó el volumen y la nota: "Sospechas: Monteoliva en la mira por la millonaria adjudicación a Médicus" funcionó como principal puerta de entrada.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-4 py-2 text-sm font-bold text-white">
              <CalendarDays className="h-4 w-4" />
              18 de mayo
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            {peakKpis.map((item) => (
              <MiniKpi key={item.label} item={item} />
            ))}
          </div>
          <div className="mt-5 rounded-3xl bg-red-50 p-5 text-sm leading-relaxed text-red-950">
            El 18M concentró 591 vistas, 329 sesiones y 242 usuarios activos. t.co / referral explicó cerca del 65% de las sesiones del día. Google Organic no lideró en volumen, pero sí mostró mayor calidad de lectura.
          </div>
        </div>
      </section>

      <section id="hallazgos" className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-700">Hallazgos clave</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">La semana tuvo más llegada, pero no toda esa entrada se convirtió en recorrido</h2>
          <p className="mt-4 text-lg leading-relaxed text-zinc-600">
            Un ranking de vistas cuenta apenas una parte. Esta semana separa alcance, lectura, entrada, equilibrio editorial y SEO para entender qué trajo tráfico y qué lo sostuvo.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <InsightCard
            icon={TrendingUp}
            title="Volumen"
            text="Subieron usuarios nuevos, usuarios activos, sesiones, vistas y eventos. El crecimiento fue real y estuvo concentrado principalmente en audiencia argentina."
          />
          <InsightCard
            icon={AlertTriangle}
            title="Profundidad"
            text="La interacción bajó de 50,81% a 44,21%. Entró más gente, pero una parte del nuevo tráfico navegó menos o tuvo menor profundidad proporcional."
          />
          <InsightCard
            icon={Search}
            title="Tres roles"
            text="X/Twitter aceleró el pico, la Home sostuvo la navegación y Google aportó menos volumen pero mayor calidad de lectura."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-700">
              Top contenidos
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Carruseles por función editorial
            </h2>
          </div>

          <div className="flex max-w-full gap-2 overflow-x-auto rounded-full bg-white p-2 shadow-sm [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const selected = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition ${
                    selected ? "bg-zinc-950 text-white" : "text-zinc-600 hover:bg-zinc-100"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
        <div className="mb-5 rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-700 shadow-sm">
          {tabDescriptions[active.id]}
        </div>

        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {active.items.map((item, index) => (
            <NoteCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-700">SEO / Search Console</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight">Google no explicó el pico, pero dejó oportunidades</h2>
          <p className="mt-4 text-lg leading-relaxed text-zinc-600">
            El SEO todavía no fue el principal motor de crecimiento semanal. Aun así, algunas páginas ya muestran visibilidad, CTR competitivo y señales para construir vida útil orgánica.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {seoKpis.map((item) => (
            <div key={item.label} className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm">
              <p className="text-sm text-zinc-500">{item.label}</p>
              <p className="mt-2 text-3xl font-black text-zinc-950">{item.value}</p>
              <p className="mt-1 text-xs text-zinc-400">{item.note}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-3xl border border-zinc-200 bg-white p-5 text-sm leading-relaxed text-zinc-700 shadow-sm">
          La mayor oportunidad aparece en el cruce entre tracción social y búsqueda orgánica: Médicus / salud / adjudicaciones ya mostró volumen, consultas y potencial de sistema relacional.
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="rounded-[2rem] bg-zinc-950 p-8 text-white md:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-300">Lectura estratégica</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight">Qué patrón aparece</h2>
              <p className="mt-5 text-lg leading-relaxed text-zinc-300">
                La semana deja una lectura clara: las redes aceleran, la Home retiene y Google madura. La tarea editorial es unir esas tres capas para que el tráfico no quede aislado en una sola nota.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                ["X/Twitter como acelerador", "Cuando una nota política o judicial entra en circulación, X/Twitter puede disparar alcance rápidamente."],
                ["Home como sistema", "La portada no fue solo una vidriera: sostuvo vistas, permanencia, scroll y recorrido interno."],
                ["Médicus como sistema relacional", "La cobertura sobre salud, adjudicaciones y fuerzas de seguridad apareció en tráfico, scroll y SEO."],
                ["SEO como maduración", "El pico de la semana vino desde X/Twitter, no desde Google. Pero el tráfico orgánico mostró señales de calidad y contenidos con potencial de crecimiento."],
              ].map(([title, text]) => (
                <div key={title} className="rounded-3xl bg-white/10 p-5 backdrop-blur">
                  <h3 className="text-lg font-black">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-700">Eventos y retención</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight">Medición preliminar de comportamiento</h2>
          <p className="mt-4 text-lg leading-relaxed text-zinc-600">
            Los eventos muestran pistas de comportamiento: vistas, scroll, engagement, clics y actividad por categorías. Ayudan a separar simple entrada de lectura más profunda.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {eventKpis.map((item) => (
            <div key={item.label} className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm">
              <p className="text-sm text-zinc-500">{item.label}</p>
              <p className="mt-2 text-3xl font-black text-zinc-950">{item.value}</p>
              <p className="mt-1 text-xs text-zinc-400">{item.note}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-3xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950">
        
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-700">Próximos pasos</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight">Acciones recomendadas</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-5">
          {[
            ["01", "Convertir notas de alto alcance en recorridos internos"],
            ["02", "Fortalecer el sistema relacional: Médicus / salud / adjudicaciones"],
            ["03", "Optimizar Home, privilegios empresariales vinculados al poder político y notas similares a Médicus para mejorar CTR orgánico"],
            ["04", "Volver a mover las notas que la audiencia leyó mejor y conectarlas con contenidos relacionados"],
          ].map(([number, text]) => (
            <div key={number} className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-black text-amber-700">{number}</p>
              <p className="mt-4 text-base font-bold leading-snug">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
