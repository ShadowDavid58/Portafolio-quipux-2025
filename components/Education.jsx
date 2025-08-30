import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Award, BookOpen } from "lucide-react"

export default function Education() {
  const education = [
    {
      title: "Ingeniería de Sistemas",
      institution: "Universidad Nacional de Colombia",
      period: "2018 - 2023",
      description: "Formación integral en desarrollo de software, bases de datos, redes y tecnologías emergentes",
      icon: <GraduationCap className="h-6 w-6" />,
      type: "Pregrado",
    },
    {
      title: "Certificación AWS Solutions Architect",
      institution: "Amazon Web Services",
      period: "2023",
      description: "Certificación en arquitectura de soluciones en la nube y servicios AWS",
      icon: <Award className="h-6 w-6" />,
      type: "Certificación",
    },
    {
      title: "Técnico en Programación de Software",
      institution: "SENA - Servicio Nacional de Aprendizaje",
      period: "2016 - 2018",
      description: "Formación técnica en desarrollo de aplicaciones y programación orientada a objetos",
      icon: <BookOpen className="h-6 w-6" />,
      type: "Técnico",
    },
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {education.map((edu, index) => (
        <Card
          key={edu.title}
          className="hover:shadow-lg transition-all duration-300 group hover:scale-105 border-border/50 hover:border-secondary/50"
        >
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="text-secondary group-hover:animate-pulse">{edu.icon}</div>
                <div>
                  <CardTitle className="text-balance group-hover:text-secondary transition-colors">
                    {edu.title}
                  </CardTitle>
                  <CardDescription className="text-primary font-medium">{edu.institution}</CardDescription>
                </div>
              </div>
              <div className="flex gap-2">
                <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30">
                  {edu.period}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {edu.type}
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-pretty">{edu.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
