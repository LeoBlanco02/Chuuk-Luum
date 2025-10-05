"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const statesByCountry = {
  mx: [
    { name: "Yucatán", level: "warn" },
    { name: "Chiapas", level: "danger" },
    { name: "Campeche", level: "ok" },
    { name: "Quintana Roo", level: "warn" },
  ],
  gt: [
    { name: "Petén", level: "warn" },
    { name: "Alta Verapaz", level: "ok" },
  ],
  hn: [{ name: "Gracias a Dios", level: "warn" }],
}

const alertHistory = [
  {
    type: "Sequía",
    level: "warn",
    coords: "21.00, -89.40",
    date: "2025-10-01",
    status: "En seguimiento",
  },
  {
    type: "Deforestación",
    level: "danger",
    coords: "19.70, -88.60",
    date: "2025-09-28",
    status: "No resuelto",
  },
  {
    type: "Plaga",
    level: "warn",
    coords: "17.10, -92.60",
    date: "2025-09-30",
    status: "Confirmado campo",
  },
]

export function AlertsScreen() {
  const [selectedCountry, setSelectedCountry] = useState<"mx" | "gt" | "hn">("mx")

  const states = statesByCountry[selectedCountry] || []

  const getDotColor = (level: string) => {
    switch (level) {
      case "danger":
        return "bg-destructive"
      case "warn":
        return "bg-warning"
      default:
        return "bg-primary"
    }
  }

  return (
    <div className="h-full overflow-y-auto bg-background">
      <div className="p-4 pb-24 space-y-4">
        {/* Country Selection */}
        <Card className="border-border shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg">Alertas por país</CardTitle>
          </CardHeader>
          <CardContent>
            <label htmlFor="country" className="text-sm text-muted-foreground mb-2 block">
              Selecciona país
            </label>
            <Select value={selectedCountry} onValueChange={(v) => setSelectedCountry(v as any)}>
              <SelectTrigger id="country" className="w-full bg-secondary border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mx">México</SelectItem>
                <SelectItem value="gt">Guatemala</SelectItem>
                <SelectItem value="hn">Honduras</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* States List */}
        <Card className="border-border shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg">Estados</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {states.map((state) => (
              <div key={state.name} className="flex items-center gap-3">
                <div className={`w-2.5 h-2.5 rounded-full ${getDotColor(state.level)}`} />
                <span className="text-sm">{state.name}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Alert History */}
        <Card className="border-border shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg">Histórico de alertas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {alertHistory.map((alert, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30">
                <div className={`w-2.5 h-2.5 rounded-full mt-1.5 ${getDotColor(alert.level)}`} />
                <div className="flex-1">
                  <div className="font-medium text-sm">{alert.type}</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {alert.coords} · {alert.date}
                  </div>
                  <div className="text-xs text-muted-foreground">Estado: {alert.status}</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
