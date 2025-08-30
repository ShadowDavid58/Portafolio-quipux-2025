import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Github, ExternalLink } from "lucide-react"

export default function Tarjetas() {
  const projects = [
    {
      title: "Sistema de Gestión de Inventarios",
      description:
        "Aplicación web completa para gestión de inventarios con React, Node.js y PostgreSQL. Incluye reportes, alertas y dashboard en tiempo real",
      image: "/modern-ecommerce-dashboard.png",
      tech: ["React", "Node.js", "PostgreSQL", "Express"],
      github: "#",
      demo: "#",
      category: "Full Stack",
    },
    {
      title: "App de Delivery Local",
      description: "Aplicación móvil para pedidos de comida local con geolocalización, pagos integrados y sistema de calificaciones",
      image: "/task-management-interface.png",
      tech: ["React Native", "Firebase", "Google Maps API", "Stripe"],
      github: "#",
      demo: "#",
      category: "Mobile App",
    },
    {
      title: "Dashboard de Analytics",
      description: "Panel de control para análisis de datos empresariales con gráficos interactivos y exportación de reportes",
      image: "/weather-dashboard-interface.png",
      tech: ["Vue.js", "D3.js", "Python", "FastAPI"],
      github: "#",
      demo: "#",
      category: "Data Analytics",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {projects.map((project, index) => (
        <Card
          key={project.title}
          className="overflow-hidden hover:shadow-lg transition-all duration-300 group hover:scale-105 border-border/50 hover:border-primary/50"
        >
          <div className="aspect-video overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <img
              src={project.image || "/placeholder.svg"}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <Badge className="absolute top-2 right-2 bg-primary/90 text-primary-foreground z-20">
              {project.category}
            </Badge>
          </div>
          <CardHeader>
            <CardTitle className="text-balance group-hover:text-primary transition-colors">{project.title}</CardTitle>
            <CardDescription className="text-pretty">{project.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((tech) => (
                <Badge
                  key={tech}
                  variant="outline"
                  className="hover:bg-secondary/20 hover:border-secondary transition-colors"
                >
                  {tech}
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                asChild
                className="hover:bg-primary/10 hover:border-primary bg-transparent"
              >
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4 mr-2" />
                  Código
                </a>
              </Button>
              <Button size="sm" asChild className="bg-secondary hover:bg-secondary/90">
                <a href={project.demo} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Demo
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
