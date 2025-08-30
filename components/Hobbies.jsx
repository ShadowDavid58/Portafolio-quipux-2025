import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Music, Camera, Gamepad2, BookOpen, Coffee, Plane } from "lucide-react"

export default function Hobbies() {
  const hobbies = [
    {
      title: "Música",
      description: "Toco guitarra y piano. Me encanta el rock clásico y la música electrónica. Siempre explorando nuevos géneros.",
      icon: <Music className="h-8 w-8" />,
      category: "Arte",
      level: "Intermedio",
    },
    {
      title: "Fotografía",
      description: "Capturando momentos especiales. Me especializo en fotografía urbana y de paisajes naturales.",
      icon: <Camera className="h-8 w-8" />,
      category: "Creatividad",
      level: "Aficionado",
    },
    {
      title: "Videojuegos",
      description: "Gamer apasionado. Me gustan los juegos de estrategia, RPGs y los indies. Siempre explorando nuevas experiencias.",
      icon: <Gamepad2 className="h-8 w-8" />,
      category: "Entretenimiento",
      level: "Experto",
    },
    {
      title: "Lectura",
      description: "Devoro libros de ciencia ficción, tecnología y biografías. Siempre aprendiendo algo nuevo.",
      icon: <BookOpen className="h-8 w-8" />,
      category: "Aprendizaje",
      level: "Avanzado",
    },
    {
      title: "Café",
      description: "Barista amateur. Me encanta experimentar con diferentes métodos de preparación y orígenes.",
      icon: <Coffee className="h-8 w-8" />,
      category: "Gastronomía",
      level: "Intermedio",
    },
    {
      title: "Viajes",
      description: "Explorando nuevos lugares y culturas. Me encanta documentar mis aventuras y conocer gente nueva.",
      icon: <Plane className="h-8 w-8" />,
      category: "Aventura",
      level: "Aficionado",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {hobbies.map((hobby, index) => (
        <Card
          key={hobby.title}
          className="group relative overflow-hidden hover:shadow-xl transition-all duration-500 hover:scale-105 border-border/50 hover:border-primary/50 bg-gradient-to-br from-background to-background/50 backdrop-blur-sm"
          style={{
            animationDelay: `${index * 100}ms`,
          }}
        >
          {/* Animated background gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          {/* Floating particles effect */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-4 right-4 w-2 h-2 bg-primary/30 rounded-full animate-pulse group-hover:animate-bounce"></div>
            <div className="absolute bottom-4 left-4 w-1 h-1 bg-secondary/40 rounded-full animate-pulse group-hover:animate-bounce" style={{ animationDelay: '0.5s' }}></div>
          </div>

          <CardHeader className="relative z-10">
            <div className="flex items-center justify-between mb-3">
              <div className="text-primary group-hover:text-secondary transition-colors duration-300 group-hover:animate-pulse">
                {hobby.icon}
              </div>
              <Badge variant="outline" className="text-xs bg-background/80 backdrop-blur-sm">
                {hobby.level}
              </Badge>
            </div>
            <CardTitle className="text-balance group-hover:text-primary transition-colors duration-300">
              {hobby.title}
            </CardTitle>
            <CardDescription className="text-primary font-medium">
              {hobby.category}
            </CardDescription>
          </CardHeader>
          
          <CardContent className="relative z-10">
            <p className="text-muted-foreground text-pretty group-hover:text-foreground transition-colors duration-300">
              {hobby.description}
            </p>
          </CardContent>

          {/* Hover effect overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </Card>
      ))}
    </div>
  )
}
