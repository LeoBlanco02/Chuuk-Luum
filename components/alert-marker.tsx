"use client"

interface AlertMarkerProps {
  type: string
  level: "ok" | "warn" | "danger"
  position: { top: string; left: string }
  onClick: () => void
}

export function AlertMarker({ type, level, position, onClick }: AlertMarkerProps) {
  const colors = {
    ok: "bg-primary",
    warn: "bg-warning",
    danger: "bg-destructive",
  }

  return (
    <button
      className={`absolute w-4 h-4 rounded-full ${colors[level]} border-2 border-background shadow-lg z-30 animate-pulse hover:scale-125 transition-transform`}
      style={{ top: position.top, left: position.left }}
      onClick={onClick}
      aria-label={`Alerta de ${type}`}
    />
  )
}
