// app/acciones-recomendadas/page.tsx
"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { MapPin, ExternalLink, ShieldCheck, ClipboardList, Send, AlertTriangle, Trees, Droplet, Bug } from "lucide-react";

type Tipo = "Sequía" | "Deforestación" | "Incendios" | "Plagas";

const TIPO_ICON: Record<Tipo, JSX.Element> = {
  "Sequía": <Droplet className="w-4 h-4" />,
  "Deforestación": <Trees className="w-4 h-4" />,
  "Incendios": <AlertTriangle className="w-4 h-4" />,
  "Plagas": <Bug className="w-4 h-4" />,
};

const TIPO_COLOR: Record<Tipo, string> = {
  "Sequía": "bg-amber-100 text-amber-800 ring-amber-200",
  "Deforestación": "bg-emerald-100 text-emerald-800 ring-emerald-200",
  "Incendios": "bg-red-100 text-red-800 ring-red-200",
  "Plagas": "bg-lime-100 text-lime-800 ring-lime-200",
};

type ActionItem = { title: string; detail?: string; linkLabel?: string; href?: string };
type ActionBlock = { heading: string; items: ActionItem[] };

const ACTIONS: Record<Tipo, ActionBlock[]> = {
  "Sequía": [
    {
      heading: "Respuesta inmediata",
      items: [
        { title: "Activar comités de sequía estatales/municipales", detail: "Convocar a protección civil, recursos hidráulicos y agricultura para coordinación interinstitucional." },
        { title: "Riego de emergencia focalizado", detail: "Priorizar cultivos estratégicos y viveros; coordinar pipas y puntos de abastecimiento.", linkLabel: "Protocolo de riego eficiente", href: "#" },
        { title: "Habilitar puntos de agua para fauna", detail: "Reducir impacto ecológico en ANP y ejidos." },
      ],
    },
    {
      heading: "Medidas de mitigación",
      items: [
        { title: "Programas de cosecha de lluvia y captación", detail: "Promover tanques, jagüeyes y techos captadores con subsidio." },
        { title: "Incentivos a riego tecnificado", detail: "Goteo, microaspersión, sensores de humedad; líneas de crédito blandas." },
        { title: "Campañas de uso eficiente del agua", detail: "Mensajes públicos y verificación de fugas en red municipal." },
      ],
    },
    {
      heading: "Monitoreo y seguimiento",
      items: [
        { title: "Vigilancia NDVI/EVI semanal", detail: "Emitir boletines y activar umbrales de alerta escalonados." },
        { title: "Integración con pronóstico estacional", detail: "Cruzar con ENSO, lluvia y temperatura para planeación agrícola." },
      ],
    },
  ],
  "Deforestación": [
    {
      heading: "Control y aplicación de la ley",
      items: [
        { title: "Operativos de inspección y aseguramiento", detail: "PROFEPA/autoridad forestal + policía ambiental; georreferenciar evidencias." },
        { title: "Suspensión de aprovechamientos irregulares", detail: "Verificar permisos; clausurar aserraderos ilegales." },
        { title: "Denuncia anónima y recompensas", detail: "Líneas directas y app ciudadana.", linkLabel: "Canal de denuncias", href: "#" },
      ],
    },
    {
      heading: "Restauración y reforestación",
      items: [
        { title: "Campañas de reforestación nativa", detail: "Especies locales, calendario de lluvias, cercado y mantenimiento." },
        { title: "Suelos degradados: bioingeniería", detail: "Barreras vivas, mulching, control de erosión y regeneración natural asistida." },
      ],
    },
    {
      heading: "Ordenamiento y gobernanza",
      items: [
        { title: "Titulación y manejo forestal comunitario", detail: "Fortalecer ejidos y UMAs con planes de manejo sostenibles." },
        { title: "Cadenas de custodia y trazabilidad", detail: "Certificación, marcaje y control de transporte maderable." },
      ],
    },
  ],
  "Incendios": [
    {
      heading: "Respuesta operativa",
      items: [
        { title: "Movilizar brigadas y atacar focos activos", detail: "Coordinación interinstitucional; ICS y seguridad del personal." },
        { title: "Cierres preventivos y avisos a población", detail: "Control de accesos, rutas de evacuación y albergues." },
        { title: "Apoyo aéreo y abastecimiento", detail: "Helibalde, retardantes y logística de agua.", linkLabel: "Guía ICS", href: "#" },
      ],
    },
    {
      heading: "Prevención y mitigación",
      items: [
        { title: "Quemas prescritas y brechas cortafuego", detail: "Planificación con comunidades y ANP; mantenimiento anual." },
        { title: "Gestión de combustibles", detail: "Retiro de material fino y poda preventiva periurbana." },
        { title: "Alertamiento temprano con térmicos", detail: "Cruzar focos MODIS/VIIRS con viento y sequedad." },
      ],
    },
    {
      heading: "Recuperación",
      items: [
        { title: "Evaluación de severidad post-incendio", detail: "Índices dNBR/RBR, priorizar laderas y cuencas." },
        { title: "Restauración hidrológica", detail: "Fajinas, diques de retención, control de erosión." },
      ],
    },
  ],
  "Plagas": [
    {
      heading: "Control y contención",
      items: [
        { title: "Monitoreo fitosanitario y muestreo", detail: "Confirmación de especie/plaga, trampas y umbrales de daño." },
        { title: "Control integrado (MIP)", detail: "Biocontrol, manejo cultural, químicos selectivos y calendarios.", linkLabel: "Manual MIP", href: "#" },
        { title: "Cuarentena y perímetros de vigilancia", detail: "Movilización controlada de plantines y madera." },
      ],
    },
    {
      heading: "Apoyos y suministros",
      items: [
        { title: "Entrega de insumos y capacitación", detail: "Bioinsumos, boquillas, EPP y talleres con extensionismo rural." },
        { title: "Fondos de contingencia", detail: "Créditos blandos y seguros paramétricos para productores." },
      ],
    },
    {
      heading: "Seguimiento",
      items: [
        { title: "Panel NDVI/EVI por polígono afectado", detail: "Medir recuperación de cobertura y vigor." },
        { title: "Informe técnico y auditoría", detail: "Transparencia y evaluación de eficacia de control." },
      ],
    },
  ],
};

export default function AccionesRecomendadasPage() {
  const sp = useSearchParams();
  const tipoParam = sp.get("tipo")?.toLowerCase() ?? null;
  const lat = sp.get("lat");
  const lng = sp.get("lng");

  const selected: Tipo[] = useMemo(() => {
    // Normaliza posibles valores
    const map: Record<string, Tipo> = {
      "sequía": "Sequía",
      "sequia": "Sequía",
      "deforestación": "Deforestación",
      "deforestacion": "Deforestación",
      "incendios": "Incendios",
      "incendio": "Incendios",
      "plaga": "Plagas",
      "plagas": "Plagas",
    };
    if (!tipoParam) return ["Sequía", "Deforestación", "Incendios", "Plagas"];
    return map[tipoParam] ? [map[tipoParam]] : ["Sequía", "Deforestación", "Incendios", "Plagas"];
  }, [tipoParam]);

  return (
    <main className="mx-auto max-w-5xl px-4 py-6">
      <header className="mb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-3">
  <div>
    <h1 className="text-2xl font-bold">Acciones recomendadas</h1>
    <p className="text-sm text-muted-foreground">
      Guía de respuesta operativa y de política pública para gobiernos.
    </p>
  </div>

  {(lat && lng) && (
    <div className="text-sm flex items-center gap-2 rounded-lg border px-3 py-2 bg-card">
      <MapPin className="w-4 h-4" />
      <span className="font-medium">
        {Number(lat).toFixed(5)}, {Number(lng).toFixed(5)}
      </span>
      {/* 🔁 Redirige a la página principal del mapa */}
      <a
        className="inline-flex items-center gap-1 underline"
        href="/"
      >
        Ver mapa <ExternalLink className="w-3 h-3" />
      </a>
    </div>
  )}
</header>


      {/* Aviso para gobiernos */}
      <div className="mb-6 grid gap-3 md:grid-cols-3">
        <div className="rounded-xl border p-4 bg-card">
          <div className="flex items-center gap-2 font-semibold mb-1"><ShieldCheck className="w-4 h-4" /> Coordinación</div>
          <p className="text-sm text-muted-foreground">Active el Centro de Operaciones (COE) y el Sistema de Comando de Incidentes (SCI) con roles claros.</p>
        </div>
        <div className="rounded-xl border p-4 bg-card">
          <div className="flex items-center gap-2 font-semibold mb-1"><ClipboardList className="w-4 h-4" /> Protocolos</div>
          <p className="text-sm text-muted-foreground">Aplique normas, permisos y protocolos sectoriales; documente evidencia georreferenciada.</p>
        </div>
        <div className="rounded-xl border p-4 bg-card">
          <div className="flex items-center gap-2 font-semibold mb-1"><Send className="w-4 h-4" /> Comunicación</div>
          <p className="text-sm text-muted-foreground">Boletines públicos, alertamiento temprano y canales de denuncia anónima.</p>
        </div>
      </div>

      {/* Bloques por tipo */}
      <section className="grid gap-6">
        {selected.map((tipo) => (
          <article key={tipo} className="rounded-2xl border p-5 bg-card">
            <div className="mb-3 flex items-center gap-2">
              <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs ring-1 ${TIPO_COLOR[tipo]}`}>
                {TIPO_ICON[tipo]} {tipo}
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {ACTIONS[tipo].map((block, idx) => (
                <div key={idx} className="rounded-xl border bg-background p-4">
                  <h3 className="font-semibold mb-2">{block.heading}</h3>
                  <ul className="space-y-2">
                    {block.items.map((it, i) => (
                      <li key={i} className="text-sm">
                        <div className="font-medium">{it.title}</div>
                        {it.detail && <p className="text-muted-foreground">{it.detail}</p>}
                        {it.href && (
                          <a className="text-xs underline inline-flex items-center gap-1 mt-1" href={it.href}>
                            {it.linkLabel ?? "Documento"} <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>

      {/* Pie con enlaces útiles (placeholders) */}
      <footer className="mt-8 text-xs text-muted-foreground">
        <div className="flex flex-wrap gap-3">
          <a className="underline" href="#">Marco normativo forestal</a>
          <a className="underline" href="#">Lineamientos de emergencia hídrica</a>
          <a className="underline" href="#">Protocolos de control de incendios</a>
          <a className="underline" href="#">Manual MIP (Manejo Integrado de Plagas)</a>
        </div>
      </footer>
    </main>
  );
}
