// helpers/alert-icons.ts
import L from "leaflet";

export function alertIcon(level: "ok" | "warn" | "danger") {
  const color = level === "danger" ? "#ef4444" : level === "warn" ? "#f59f00" : "#39d98a";
  // Usamos un DivIcon minimalista con círculo y borde
  return L.divIcon({
    className: "alert-pin",
    html: `<span style="
      display:inline-block;width:14px;height:14px;border-radius:999px;
      background:${color};border:2px solid #0b1e22;box-shadow:0 0 0 2px rgba(0,0,0,.25);
      "></span>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9], // centro del círculo
  });
}
