// src/lib/alerts.ts
export const ALERTS = [
  {
    id: 1,
    type: "Sequía",
    level: "warn" as const,
    lat: 20.97,
    lng: -89.62,
    date: "2025-09-28",
    ndvi: [0.6, 0.55, 0.52, 0.47, 0.42],
    status: "En seguimiento",
  },
  {
    id: 2,
    type: "Deforestación",
    level: "danger" as const,
    lat: 19.7,
    lng: -88.6,
    date: "2025-09-25",
    ndvi: [0.72, 0.70, 0.55, 0.40, 0.33],
    status: "No resuelto",
  },
  {
    id: 3,
    type: "Plaga",
    level: "warn" as const,
    lat: 17.1,
    lng: -92.6,
    date: "2025-09-27",
    ndvi: [0.66, 0.61, 0.60, 0.54, 0.50],
    status: "Confirmado campo",
  },
];
