import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Eye,
  Gauge,
  MousePointerClick,
  Newspaper,
  Search,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";

const periodInfo = {
  current: "8 — 14 may 2026",
  previous: "1 — 7 may 2026",
  label: "Confidencial · Reporte semanal #2",
};

const summaryKpis = [
  {
    label: "Usuarios activos",
    value: "389",
    previous: "1.294",
    change: "-69,9%",
    direction: "down",
    note: "menor alcance general",
  },
  {
    label: "Vistas",
    value: "2.387",
    previous: "3.470",
    change: "-31,2%",
    direction: "down",
    note: "consumo total",
  },
  {
    label: "Interacción",
    value: "41,15%",
    previous: "36,19%",
    change: "+4,96 pts",
    direction: "up",
    note: "mejora en calidad de sesión",
  },
  {
    label: "Duración media",
    value: "11:38",
    previous: "04:19",
    change: "+7:19",
    direction: "up",
    note: "lectura más profunda",
  },
  {
    label: "Organic Search",
    value: "204",
    previous: "135",
    change: "+51,1%",
    direction: "up",
    note: "sesiones desde Google",
  },
  {
    label: "Eventos por sesión",
    value: "9,94",
    previous: "6,89",
    change: "+44,3%",
    direction: "up",
    note: "mayor actividad por visita",
  },
];

const seoKpis = [
  { label: "Clics desde Google", value: "54", note: "tráfico orgánico" },
  { label: "Impresiones", value: "880", note: "visibilidad en resultados" },
  { label: "CTR", value: "6,14%", note: "clics sobre impresiones" },
  { label: "Posición media", value: "7,39", note: "zona competitiva" },
];

const eventKpis = [
  { label: "Eventos registrados", value: "7.995", note: "medición GA4" },
  { label: "Eventos por sesión", value: "10,04", note: "acciones promedio" },
  { label: "Sesiones con interacción", value: "316", note: "visitas activas" },
  { label: "Scroll registrado", value: "394", note: "135 usuarios" },
];

const reachNotes = [
  {
    title: "Furlán quedó expuesto en la pelea electoral de la UOM nacional",
    badge: "Mayor alcance",
    metric: "62 vistas · 47 sesiones",
    insight: "Lideró el alcance pese a haber sido publicada el 13 de mayo: tracción inicial rápida.",
    action: "Revisar apertura, estructura y enlaces internos para mejorar interacción.",
    category: "Gremiales",
    image: "/images/furlan-uom.jpg",
  },
  {
    title: "Mercado Libre y los medicamentos: la guerra silenciosa que divide al Gobierno",
    badge: "Alcance + lectura",
    metric: "55 vistas · 62,07% interacción",
    insight: "Una de las notas más sólidas: combina volumen, interacción y eventos por sesión.",
    action: "Escalar el eje medicamentos, Gobierno y regulación sanitaria.",
    category: "Salud y poder",
    image: "/images/mercado-libre-medicamentos.jpg",
  },
  {
    title: "Explosiva denuncia: apuntan a Bullrich por presiones a jueces",
    badge: "Volumen relativo",
    metric: "44 vistas · 06:08 duración",
    insight: "Tiene permanencia alta, pero baja interacción: buena lectura pasiva, baja recirculación.",
    action: "Agregar contexto, relacionados judiciales y llamados a seguir leyendo.",
    category: "Judiciales",
    image: "/images/denuncia-bullrich.jpg",
  },
  {
    title: "Adorni y una denuncia que apunta a Casa Rosada y a Peter Thiel",
    badge: "Caso atípico",
    metric: "39 vistas · 4 usuarios activos",
    insight: "Pieza anterior al período: puede reflejar tráfico residual o recirculación puntual.",
    action: "Monitorear fuente, accesos repetidos y comportamiento por canal.",
    category: "Política",
    image: "/images/adorni-casa-rosada.jpg",
  },
  {
    title: "Saber parar: la ley olvidada de la política que quiere gobernar",
    badge: "Entrada secundaria",
    metric: "35 vistas · 30 sesiones",
    insight: "Sostuvo presencia durante el período con interacción media y tráfico residual.",
    action: "Conectar con notas de análisis político y continuidad temática.",
    category: "Análisis",
    image: "/images/saber-parar.jpg",
  },
];

const depthNotes = [
  {
    title: "El PRO de Mauricio Macri se aleja de Milei y reclama otro rumbo",
    badge: "Máxima interacción",
    metric: "90,91% interacción · 05:41",
    insight: "La mejor interacción pura del período, aunque con muestra reducida.",
    action: "Usar como señal cualitativa para seguimiento de interna PRO / Milei.",
    category: "Política",
    image: "/images/pro-macri.jpg",
  },
  {
    title: "ARCA y PSA desbarataron una ruta narco con courier hacia Europa",
    badge: "Mayor permanencia",
    metric: "81,82% interacción · 07:52",
    insight: "Alta interacción y una de las duraciones más fuertes entre las notas analizadas.",
    action: "Reforzar seguridad, aduana y crimen organizado como línea SEO/editorial.",
    category: "Seguridad",
    image: "/images/arca-psa.jpg",
  },
  {
    title: "Medicus controlará el millonario esquema sanitario de las fuerzas federales",
    badge: "Buena base",
    metric: "69,57% interacción · 05:33",
    insight: "Combina buena lectura, señal SEO y eje sensible de salud/fuerzas federales.",
    action: "Actualizar y enlazar con Superintendencia, Stivelman y sistema sanitario.",
    category: "Salud y poder",
    image: "/images/medicus-stivelman.jpg",
  },
  {
    title: "Las mujeres de Adorni: nombres, internas, privilegios y presuntos affaires",
    badge: "Tracción reciente",
    metric: "59,09% interacción · 06:35",
    insight: "Publicada el 13 de mayo, mostró buena permanencia en poco tiempo.",
    action: "Monitorear si el tema escala o queda como pico de coyuntura.",
    category: "Política",
    image: "/images/mujeres-adorni.jpg",
  },
  {
    title: "Mercado Libre y los medicamentos: la guerra silenciosa que divide al Gobierno",
    badge: "Lectura equilibrada",
    metric: "62,07% interacción · 6,41 eventos/sesión",
    insight: "No solo trajo volumen: también sostuvo una buena calidad de sesión.",
    action: "Convertir el tema en cluster de seguimiento.",
    category: "Salud y regulación",
    image: "/images/mercado-libre-medicamentos.jpg",
  },
];

const entryPages = [
  {
    title: "Home / Confidencial.ar",
    badge: "Nodo central",
    metric: "1.279 vistas · 238 sesiones",
    insight: "La portada funcionó como núcleo de navegación: 23:34 de duración media y 5,37 vistas por sesión.",
    action: "Cuidar jerarquía editorial, módulos internos y distribución visual.",
    category: "Home",
    image: "/images/confidencial-home.jpg",
  },
  {
    title: "La Justicia frenó la elección del SUP y escaló la interna gremial",
    badge: "Entrada gremial",
    metric: "44 sesiones · 43 usuarios",
    insight: "Funcionó como puerta de entrada, pero con baja interacción posterior.",
    action: "Sumar contexto, enlaces a gremiales y continuidad de conflicto sindical.",
    category: "Gremiales",
    image: "/images/justicia-sup.jpg",
  },
  {
    title: "Saber parar: la ley olvidada de la política que quiere gobernar",
    badge: "Entrada secundaria",
    metric: "43 sesiones · 34,88% interacción",
    insight: "Entrada con mejor interacción relativa que otras puertas editoriales del período.",
    action: "Enlazar con análisis político y notas interpretativas.",
    category: "Análisis",
    image: "/images/saber-parar.jpg",
  },
  {
    title: "Furlán quedó expuesto en la pelea electoral de la UOM nacional",
    badge: "Tracción rápida",
    metric: "47 sesiones · publicada el 13/5",
    insight: "En poco tiempo entró al ranking de alcance y también registró scroll destacado.",
    action: "Optimizar retención para aprovechar mejor la entrada inicial.",
    category: "Gremiales",
    image: "/images/furlan-uom.jpg",
  },
];

const balanceNotes = [
  {
    title: "Mercado Libre y los medicamentos: la guerra silenciosa que divide al Gobierno",
    badge: "Mejor equilibrio",
    metric: "55 vistas · 62,07% interacción",
    insight: "La pieza más sólida por combinación de alcance, interacción y eventos por sesión.",
    action: "Escalar con notas relacionadas sobre medicamentos, regulación y Gobierno.",
    category: "Salud y regulación",
    image: "/images/mercado-libre-medicamentos.jpg",
  },
  {
    title: "Medicus controlará el millonario esquema sanitario de las fuerzas federales",
    badge: "SEO + lectura",
    metric: "9 clics Google · 69,57% interacción",
    insight: "Buena señal cruzada: responde en Google y sostiene permanencia dentro del sitio.",
    action: "Reforzar el eje salud, fuerzas federales y Superintendencia.",
    category: "Salud y poder",
    image: "/images/medicus-stivelman.jpg",
  },
  {
    title: "Las mujeres de Adorni: nombres, internas, privilegios y presuntos affaires",
    badge: "Reciente + permanencia",
    metric: "33 vistas · 06:35 duración",
    insight: "Publicada al final del período, mostró una lectura más profunda que el promedio.",
    action: "Observar si genera seguimiento o solo interés coyuntural.",
    category: "Política",
    image: "/images/mujeres-adorni.jpg",
  },
  {
    title: "ARCA y PSA desbarataron una ruta narco con courier hacia Europa",
    badge: "Alta calidad",
    metric: "81,82% interacción · 07:52",
    insight: "Señal fuerte de interés en seguridad y crimen organizado.",
    action: "Construir cobertura relacionada con Aduana, PSA, courier y Europa.",
    category: "Seguridad",
    image: "/images/arca-psa.jpg",
  },
  {
    title: "Los hijos de Jorge Macri compraron un campo en Río Negro",
    badge: "Vida útil extendida",
    metric: "58,33% interacción · 04:21",
    insight: "Nota antigua que todavía conserva señales de interés orgánico y lectura.",
    action: "Monitorear tráfico residual y enlazar si reaparece el tema.",
    category: "Política",
    image: "/images/macri-hijos-propiedad.jpg",
  },
];

const adjustmentNotes = [
  {
    title: "Furlán quedó expuesto en la pelea electoral de la UOM nacional",
    badge: "Prioridad",
    metric: "62 vistas · 14,89% interacción",
    insight: "Alta tracción inicial, pero baja interacción. No es una nota débil: es una oportunidad clara de optimización.",
    action: "Revisar primer scroll, subtítulos, enlaces internos y continuidad temática.",
    category: "Ajuste editorial",
    image: "/images/furlan-uom.jpg",
  },
  {
    title: "Explosiva denuncia: apuntan a Bullrich por presiones a jueces",
    badge: "Buena permanencia",
    metric: "06:08 duración · 25% interacción",
    insight: "La gente permanece, pero no genera suficiente interacción o recirculación.",
    action: "Agregar contexto judicial, relacionados y llamados a seguir leyendo.",
    category: "Judiciales",
    image: "/images/denuncia-bullrich.jpg",
  },
  {
    title: "La Justicia frenó la elección del SUP y escaló la interna gremial",
    badge: "Buen SEO, baja retención",
    metric: "23,53% CTR · 15,91% interacción",
    insight: "Convierte bien desde Google, pero después necesita mejor profundidad de navegación.",
    action: "Trabajar contexto, enlaces gremiales y estructura de lectura.",
    category: "Gremiales",
    image: "/images/justicia-sup.jpg",
  },
  {
    title: "Adorni y una denuncia que apunta a Casa Rosada y a Peter Thiel",
    badge: "Monitorear",
    metric: "39 vistas · 4 usuarios activos",
    insight: "Caso atípico: pocas personas concentraron varias sesiones o accesos.",
    action: "Revisar fuente de tráfico y comportamiento acumulado.",
    category: "Política",
    image: "/images/adorni-casa-rosada.jpg",
  },
];

const seoNotes = [
  {
    title: "Home / Confidencial.ar",
    badge: "Alta visibilidad",
    metric: "336 impresiones · 3,87% CTR",
    insight: "La Home es la página más visible en Google, pero todavía convierte poco en clics.",
    action: "Optimizar title, descripción y propuesta de valor de marca.",
    category: "Oportunidad SEO",
    image: "/images/confidencial-home.jpg",
  },
  {
    title: "Feriado local en Buenos Aires",
    badge: "Búsqueda de servicio",
    metric: "77 impresiones · 3,9% CTR",
    insight: "Buena posición e impresiones, pero baja conversión a clics.",
    action: "Ajustar título, fecha, localidad y respuesta directa a la búsqueda.",
    category: "Servicio",
    image: "/images/feriado-buenos.jpg",
  },
  {
    title: "Medicus controlará el millonario esquema sanitario de las fuerzas federales",
    badge: "Potencial de escala",
    metric: "117 impresiones · 9 clics",
    insight: "Buen rendimiento inicial y oportunidad de ampliar el cluster salud/fuerzas.",
    action: "Actualizar, enlazar y producir seguimiento editorial.",
    category: "Salud y poder",
    image: "/images/medicus-stivelman.jpg",
  },
  {
    title: "La Justicia frenó la elección del SUP",
    badge: "Buen CTR",
    metric: "23,53% CTR · posición 4",
    insight: "Google la convierte bien; la oportunidad está después del clic.",
    action: "Mejorar retención y recirculación dentro de la nota.",
    category: "Gremiales",
    image: "/images/justicia-sup.jpg",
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
    "Estas páginas muestran por dónde entra la audiencia. La portada funciona como distribuidora; algunas notas y búsquedas simples actúan como puertas laterales hacia el medio.",
  balance:
    "Acá están las notas más equilibradas: no dependen de una sola métrica. Tienen algo de llegada, algo de lectura y señales suficientes como para mirar qué hicieron bien.",
  adjustment:
    "Estas notas no fallaron necesariamente: dejaron una pregunta. Atrajeron o circularon, pero podrían haber convertido mejor esa visita en lectura, recorrido o continuidad.",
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
              Una lectura editorial de la semana: qué perdió volumen, qué ganó profundidad y qué señales empiezan a mostrar Google, la portada y las notas del período.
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
                  <h2 className="text-2xl font-black">Menos alcance, más permanencia</h2>
                </div>
                <BarChart3 className="h-7 w-7 text-red-600" />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {summaryKpis.slice(0, 4).map((kpi) => (
                  <MiniKpi key={kpi.label} item={kpi} />
                ))}
              </div>
              <div className="mt-5 rounded-2xl bg-red-50 p-4 text-sm leading-relaxed text-red-950">
                La semana no trajo una ola grande de usuarios, pero sí visitas más largas, más actividad por sesión y una señal orgánica mejor que la anterior.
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
            Semana analizada: <strong>{periodInfo.current}</strong>. Base de comparación: <strong>{periodInfo.previous}</strong>. La lectura no busca solo decir si “subió” o “bajó”, sino entender qué cambió en la calidad del tráfico.
          </p>
        </div>

        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scroll-smooth overscroll-x-contain">
          {summaryKpis.map((kpi) => (
            <KpiCard key={kpi.label} kpi={kpi} />
          ))}
        </div>
      </section>

      <section id="hallazgos" className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-700">Hallazgos clave</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">No todas las notas cumplen la misma función</h2>
          <p className="mt-4 text-lg leading-relaxed text-zinc-600">
            Un ranking de vistas cuenta apenas una parte de la historia. Separar alcance, profundidad, puertas de entrada, equilibrio editorial y SEO permite entender qué nota atrajo, cuál retuvo y cuál merece una segunda oportunidad.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <InsightCard
            icon={TrendingDown}
            title="Volumen"
            text="La semana tuvo menos empuje social y no apareció una nota fuerte equivalente a la anterior. Eso explica buena parte de la baja sin reducir el diagnóstico a “cayó todo”."
          />
          <InsightCard
            icon={Users}
            title="Profundidad"
            text="Llegó menos gente, pero quienes entraron se quedaron más tiempo y dejaron más señales de actividad. La visita fue más chica en escala, pero más valiosa en lectura."
          />
          <InsightCard
            icon={Search}
            title="SEO"
            text="Google ya empezó a mostrar al sitio: 880 apariciones y 54 clics. La portada aparece como marca incipiente y algunas notas muestran señales para construir agenda orgánica."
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
          <h2 className="mt-3 text-4xl font-black tracking-tight">Visibilidad orgánica inicial</h2>
          <p className="mt-4 text-lg leading-relaxed text-zinc-600">
            El sitio ya aparece en búsquedas: ahora el desafío es que más usuarios elijan entrar y que esa entrada no termine en una visita aislada.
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
          Las búsquedas de servicio —un feriado, un nombre propio, una consulta puntual— no reemplazan la identidad política del medio. Pero sí pueden traer lectores desde lugares inesperados y, con buenos enlaces internos, llevarlos hacia notas de mayor peso editorial.
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="rounded-[2rem] bg-zinc-950 p-8 text-white md:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-300">Lectura estratégica</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight">Qué patrón aparece</h2>
              <p className="mt-5 text-lg leading-relaxed text-zinc-300">
                La semana deja una lectura doble: menos alcance general, pero más permanencia. La Home aparece como sistema de navegación y Search Console empieza a mostrar nombres, temas y búsquedas que conviene seguir de cerca.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                ["Home como sistema", "La portada no fue solo una vidriera: sostuvo vistas, permanencia y recorrido interno."],
                ["Furlán como arranque rápido", "Publicada el 13 de mayo, llegó enseguida al primer lugar de alcance. La oportunidad está en convertir ese arranque en más interacción."],
                ["Medicus como línea", "No aparece como una nota aislada: conecta salud, fuerzas federales, Superintendencia y nombres propios con potencial de seguimiento."],
                ["Servicio como entrada", "Una búsqueda simple también puede abrir la puerta al medio. La clave es que no quede aislada y encuentre caminos hacia la agenda política."],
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
            Los eventos muestran pistas de comportamiento: vistas, scroll, engagement, clics y actividad por categorías. Todavía no son una medición completa, pero ayudan a ver cómo se mueve el lector dentro del sitio.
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
            ["01", "Revisar notas que arrancan fuerte pero no convierten bien la visita"],
            ["02", "Convertir entradas desde Google en recorridos dentro del sitio"],
            ["03", "Profundizar líneas que combinan lectura, SEO y agenda política"],
            ["04", "Trabajar títulos y snippets (primeros párrafos, info que muestra google), donde Google ya muestra al medio"],
            ["05", "Ordenar la medición para distinguir lectura real de simples etiquetas (maximizar recorrido)"],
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
