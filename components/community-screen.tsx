import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CommunityScreen() {
  return (
    <div className="h-full overflow-y-auto bg-background">
      <div className="p-4 pb-24 space-y-4">
        {/* Campaign Card */}
        <Card className="border-border shadow-lg">
          <CardHeader>
            <Badge className="w-fit mb-2 bg-secondary border border-border text-[#9dd9d1]">Convocatoria</Badge>
            <CardTitle className="text-lg">Campaña regional contra la deforestación</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Postula tu comunidad para recibir apoyo y monitoreo satelital + brigadas locales.
            </p>
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              Ver más <ArrowRight className="w-4 h-4" />
            </Button>
          </CardContent>
        </Card>

        {/* Key Dates Card */}
        <Card className="border-border shadow-lg">
          <CardHeader>
            <Badge className="w-fit mb-2 bg-secondary border border-border text-[#9dd9d1]">Fechas</Badge>
            <CardTitle className="text-lg">Días clave</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-primary" />
              <span className="text-sm">Inicio tentativo de lluvias · 15 mayo (Mesoamérica)</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-warning" />
              <span className="text-sm">Temporada de incendios · feb–jun</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-primary" />
              <span className="text-sm">Día de la Tierra · 22 abril</span>
            </div>
          </CardContent>
        </Card>

        {/* Blog Card */}
        <Card className="border-border shadow-lg">
          <CardHeader>
            <Badge className="w-fit mb-2 bg-secondary border border-border text-[#9dd9d1]">Blog</Badge>
            <CardTitle className="text-lg">Cómo interpretar el NDVI en tu parcela</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Guía práctica para campesinos y técnicos: umbrales, estacionalidad y anomalías.
            </p>
            <Button variant="link" className="p-0 h-auto text-[#7dd3fc]">
              Leer más →
            </Button>
          </CardContent>
        </Card>

        {/* Support Programs */}
        <Card className="border-border shadow-lg">
          <CardHeader>
            <Badge className="w-fit mb-2 bg-secondary border border-border text-[#9dd9d1]">Apoyo</Badge>
            <CardTitle className="text-lg">Programas de sequía y riego</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Accede a recursos y financiamiento para sistemas de riego en zonas afectadas por sequía.
            </p>
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              Más información <ArrowRight className="w-4 h-4" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
