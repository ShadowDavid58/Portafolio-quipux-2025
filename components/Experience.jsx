import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Database, Globe } from "lucide-react"

export default function Experience() {
  const experience = [
    {
      title: "Desarrollador Full Stack Senior",
      company: "Globant Colombia",
      period: "2022 - Presente",
      description: "Desarrollo de aplicaciones web y móviles usando React, Node.js y AWS. Liderazgo técnico en proyectos para clientes internacionales.",
      icon: <Code className="h-6 w-6" />,
    },
    {
      title: "Desarrollador Backend",
      company: "Rappi",
      period: "2020 - 2022",
      description: "Desarrollo de APIs RESTful y microservicios usando Java Spring Boot. Optimización de bases de datos y mejora de rendimiento.",
      icon: <Database className="h-6 w-6" />,
    },
    {
      title: "Desarrollador Frontend Junior",
      company: "Mercado Libre Colombia",
      period: "2019 - 2020",
      description: "Desarrollo de interfaces de usuario con React y TypeScript. Implementación de componentes reutilizables y optimización de UX.",
      icon: <Globe className="h-6 w-6" />,
    },
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {experience.map((exp, index) => (
        <Card
          key={exp.title}
          className="hover:shadow-lg transition-all duration-300 group hover:scale-105 border-border/50 hover:border-primary/50"
        >
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="text-primary group-hover:animate-pulse">{exp.icon}</div>
                <div>
                  <CardTitle className="text-balance group-hover:text-primary transition-colors">{exp.title}</CardTitle>
                  <CardDescription className="text-secondary font-medium">{exp.company}</CardDescription>
                </div>
              </div>
              <Badge variant="secondary" className="bg-accent/20 text-accent border-accent/30">
                {exp.period}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-pretty">{exp.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
