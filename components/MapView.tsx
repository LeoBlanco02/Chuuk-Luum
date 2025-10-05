"use client";

import { useEffect, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Button } from "@/components/ui/button";
import { Plus, Minus, Search } from "lucide-react";

/* ------- Leaflet: icono por defecto (evita 404) ------- */
function useSetupLeafletIcon() {
  useEffect(() => {
    const defaultIcon = L.icon({
      iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
      shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      iconSize: [25, 41],
      iconAnchor: [12, 41],
    });
    (L.Marker.prototype as any).options.icon = defaultIcon;
  }, []);
}

/* ------- Tipos y helpers ------- */
type AlertType = "Sequía" | "Plaga" | "Deforestación";
type AlertLevel = "warn" | "danger" | "ok";
type Alert = {
  id: number;
  type: AlertType;
  level: AlertLevel;
  lat: number;
  lng: number;
  ndviWeeks: number[][];   // varias semanas (cada una 7 puntos)
  datesWeeks: string[][];  // mismas semanas pero con fechas (YYYY-MM-DD)
};

const colorByType: Record<AlertType, string> = {
  "Sequía": "#f59f00",
  "Plaga": "#22c55e",
  "Deforestación": "#ef4444",
};

/* ------- Dataset DEMO con 4 semanas (28 puntos) ------- */
const ALERTS: Alert[] = [
  {
    id: 1,
    type: "Sequía",
    level: "warn",
    lat: 21.012384,
    lng: -89.692317,
    ndviWeeks: [
      [0.58, 0.56, 0.55, 0.54, 0.52, 0.50, 0.49],
      [0.49, 0.48, 0.47, 0.46, 0.44, 0.43, 0.42],
      [0.43, 0.44, 0.45, 0.44, 0.43, 0.42, 0.41],
      [0.41, 0.40, 0.39, 0.38, 0.38, 0.37, 0.36],
    ],
    datesWeeks: mkDatesByWeeks("2025-02-13", 4),
  },
  {
    id: 2,
    type: "Deforestación",
    level: "danger",
    lat: 20.892481,
    lng: -90.219408,
    ndviWeeks: [
      [0.71, 0.70, 0.68, 0.65, 0.62, 0.58, 0.55],
      [0.54, 0.52, 0.50, 0.48, 0.46, 0.44, 0.41],
      [0.40, 0.39, 0.40, 0.39, 0.38, 0.37, 0.36],
      [0.36, 0.35, 0.35, 0.34, 0.34, 0.33, 0.33],
    ],
    datesWeeks: mkDatesByWeeks("2025-02-13", 4),
  },
  {
    id: 3,
    type: "Plaga",
    level: "warn",
    lat: 21.049755,
    lng: -88.854945,
    ndviWeeks: [
      [0.66, 0.65, 0.64, 0.64, 0.63, 0.62, 0.60],
      [0.60, 0.59, 0.58, 0.57, 0.56, 0.55, 0.54],
      [0.54, 0.53, 0.53, 0.52, 0.52, 0.51, 0.51],
      [0.51, 0.50, 0.50, 0.49, 0.49, 0.48, 0.48],
    ],
    datesWeeks: mkDatesByWeeks("2025-02-13", 4),
  },
];

/* ------- Utilidades de fechas ------- */
function pad2(n: number) { return String(n).padStart(2, "0"); }
function toYMD(dt: Date) {
  const y = dt.getUTCFullYear();
  const m = pad2(dt.getUTCMonth() + 1);
  const d = pad2(dt.getUTCDate());
  return `${y}-${m}-${d}`;
}
function mkDatesByWeeks(anchor: string, weeks: number): string[][] {
  const [y, m, d] = anchor.split("-").map(Number);
  const end = new Date(Date.UTC(y, m - 1, d));
  const totalDays = weeks * 7;
  const start = new Date(end);
  start.setUTCDate(end.getUTCDate() - (totalDays - 1));
  const out: string[][] = [];
  let current = new Date(start);
  for (let w = 0; w < weeks; w++) {
    const row: string[] = [];
    for (let i = 0; i < 7; i++) {
      row.push(toYMD(current));
      current.setUTCDate(current.getUTCDate() + 1);
    }
    out.push(row);
  }
  return out;
}

/* ------- Sparkline semanal (todas las semanas) ------- */
function WeekSparkline({
  weeks,
  width = 200,
  height = 64,
  stroke = "#10b981",
  showSeparators = true,
  dotRadius = 2.5,
}: {
  weeks: number[][];
  width?: number;
  height?: number;
  stroke?: string;
  showSeparators?: boolean;
  dotRadius?: number;
}) {
  const values = weeks.flat();
  if (!values.length) return null;

  const min = Math.min(...values);
  const max = Math.max(...values);
  const n = values.length;
  const padding = 8;

  const yScale = (v: number) => {
    if (max === min) return height / 2;
    return height - ((v - min) / (max - min)) * (height - padding * 2) - padding;
  };
  const xStep = n > 1 ? (width - padding * 2) / (n - 1) : 0;

  const d = values
    .map((v, i) => `${i === 0 ? "M" : "L"} ${padding + i * xStep} ${yScale(v)}`)
    .join(" ");

  const separators = showSeparators
    ? weeks.slice(0, -1).map((_, idx) => {
        const x = padding + (idx + 1) * 7 * xStep;
        return (
          <line
            key={idx}
            x1={x}
            y1={padding}
            x2={x}
            y2={height - padding}
            stroke="rgba(255,255,255,.25)"
            strokeDasharray="3 3"
          />
        );
      })
    : null;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <rect x={0} y={0} width={width} height={height} rx={8} fill="rgba(255,255,255,0.06)" />
      {separators}
      <path d={d} fill="none" stroke={stroke} strokeWidth={2} />
      {values.map((v, i) => (
        <circle key={i} cx={padding + i * xStep} cy={yScale(v)} r={dotRadius} fill={stroke} />
      ))}
    </svg>
  );
}

/* ------- Línea de tiempo estática (L → D) ------- */
function Timeline7({
  dates,                // no se usa para las letras; lo dejamos para mantener la firma
  color = "#9ca3af",    // gris para puntos inactivos
  activeColor = "#ffffff", // color del punto activo (Domingo)
}: {
  dates: string[];
  color?: string;
  activeColor?: string;
}) {
  // Letras fijas empezando en Lunes y terminando en Domingo
  const DAY_LETTERS = ["L", "M", "X", "J", "V", "S", "D"];
  const N = 7;

  return (
    <div style={{ marginTop: 8 }}>
      {/* Línea base + 7 puntos */}
      <div
        style={{
          height: 2,
          background: "rgba(255,255,255,0.25)",
          position: "relative",
          margin: "8px 2px 6px",
        }}
      >
        {Array.from({ length: N }).map((_, i) => (
          <span
            key={i}
            style={{
              position: "absolute",
              left: `${(i / (N - 1)) * 100}%`,
              transform: "translateX(-50%)",
              top: -4,
              width: 8,
              height: 8,
              borderRadius: 9999,
              background: i === N - 1 ? activeColor : color, // Domingo activo
              boxShadow: "0 0 0 2px rgba(0,0,0,.25)",
            }}
          />
        ))}
      </div>

      {/* Fila de letras L M X J V S D */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: 2,
          fontSize: 10,
          color: "rgba(0, 0, 0, 0.85)",
          textAlign: "center",
          marginBottom: 2,
        }}
      >
        {DAY_LETTERS.map((ch, i) => (
          <span
            key={`dl_${i}`}
            style={{ fontWeight: i === DAY_LETTERS.length - 1 ? 700 : 400 }} // resalta Domingo
          >
            {ch}
          </span>
        ))}
      </div>
    </div>
  );
}


/* ------- Popup enriquecido ------- */
function AlertPopup({ a }: { a: Alert }) {
  const color = colorByType[a.type];
  const flatVals = a.ndviWeeks.flat();
  const flatDates = a.datesWeeks.flat();
  const last = flatVals[flatVals.length - 1];

  // últimos 7 días (fechas)
  const last7Dates = flatDates.slice(-7);

  return (
    <div className="text-sm" style={{ minWidth: 240 }}>
      <div style={{ fontWeight: 700, marginBottom: 6, display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ display: "inline-block", width: 10, height: 10, borderRadius: 9999, background: color }} />
        {a.type}
      </div>

      <div className="text-xs text-gray-400" style={{ marginBottom: 6 }}>
        {a.lat.toFixed(5)}, {a.lng.toFixed(5)}
      </div>

      <div className="mb-1 text-xs text-gray-400">NDVI por semana (todos los puntos)</div>
      <WeekSparkline weeks={a.ndviWeeks} stroke={color} />

      {/* Línea de tiempo de 7 días */}
      <div className="mt-2 text-xs text-gray-400">Línea de tiempo (7 días)</div>
      <Timeline7 dates={last7Dates} />

      <div className="mt-2 flex items-center justify-between text-xs">
        <span>Último: <b>{last.toFixed(2)}</b></span>
        <a
          href={`/acciones-recomendadas?tipo=${encodeURIComponent(a.type)}&lat=${a.lat}&lng=${a.lng}`}
          style={{ textDecoration: "underline" }}
        >
          Ver acciones recomendadas
        </a>
      </div>
    </div>
  );
}

/* ------- Controles de zoom ------- */
function ZoomControls() {
  const map = useMap();
  const zoomIn  = () => map.setZoom(Math.min(map.getZoom() + 1, map.getMaxZoom()));
  const zoomOut = () => map.setZoom(Math.max(map.getZoom() - 1, map.getMinZoom()));
  return (
    <div className="absolute right-4 bottom-24 flex flex-col gap-2 z-[1000]">
      <Button aria-label="Buscar" size="icon" className="bg-card border border-border shadow-lg text-white">
        <Search className="w-5 h-5 text-white" />
      </Button>
      <Button aria-label="Acercar" size="icon" onClick={zoomIn} className="bg-card border border-border shadow-lg text-white">
        <Plus className="w-5 h-5 text-white" />
      </Button>
      <Button aria-label="Alejar" size="icon" onClick={zoomOut} className="bg-card border border-border shadow-lg text-white">
        <Minus className="w-5 h-5 text-white" />
      </Button>
    </div>
  );
}

/* ------- Componente principal ------- */
export default function MapViewClient() {
  useSetupLeafletIcon();

  const DATE = "2025-02-13";
  const LAYER = "MODIS_Terra_EVI_8Day";
  const tileUrl = useMemo(
    () => `https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/${LAYER}/default/${DATE}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg`,
    []
  );

  return (
    <div className="relative h-full w-full" style={{ height: "100vh" }}>
      <MapContainer
        center={[20.95, -89.9]}
        zoom={7}
        minZoom={1}
        maxZoom={9}
        style={{ height: "100%", width: "100%", zIndex: 0 }}
        zoomControl={false}
        worldCopyJump={false}
        doubleClickZoom={false}
      >
        <TileLayer url={tileUrl} attribution="Imagery © NASA GIBS — MODIS Terra EVI 8-Day" noWrap />

        {ALERTS.map((a) => (
          <Marker
            key={a.id}
            position={[a.lat, a.lng]}
            icon={L.divIcon({
              className: "alert-pin",
              html: `<span style="
                display:inline-block;width:14px;height:14px;border-radius:999px;
                background:${colorByType[a.type]};
                border:2px solid #0b1e22;box-shadow:0 0 0 2px rgba(0,0,0,.25);
              "></span>`,
              iconSize: [18, 18],
              iconAnchor: [9, 9],
            })}
          >
            <Popup>
              <AlertPopup a={a} />
            </Popup>
          </Marker>
        ))}

        <ZoomControls />
      </MapContainer>
    </div>
  );
}
