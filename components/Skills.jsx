import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Database, Globe, Smartphone, Cloud, Zap } from "lucide-react"

export default function Skills() {
  const skills = [
    { name: "React", level: 95, icon: <Code className="h-8 w-8" />, category: "Frontend" },
    { name: "Node.js", level: 90, icon: <Code className="h-8 w-8" />, category: "Backend" },
    { name: "TypeScript", level: 88, icon: <Code className="h-8 w-8" />, category: "Frontend" },
    { name: "PostgreSQL", level: 85, icon: <Database className="h-8 w-8" />, category: "Database" },
    { name: "AWS", level: 82, icon: <Cloud className="h-8 w-8" />, category: "Cloud" },
    { name: "React Native", level: 80, icon: <Smartphone className="h-8 w-8" />, category: "Mobile" },
    { name: "MongoDB", level: 78, icon: <Database className="h-8 w-8" />, category: "Database" },
    { name: "Docker", level: 75, icon: <Zap className="h-8 w-8" />, category: "DevOps" },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {skills.map((skill, index) => (
        <Card
          key={skill.name}
          className="group relative overflow-hidden hover:shadow-xl transition-all duration-500 hover:scale-105 border-border/50 hover:border-primary/50 bg-gradient-to-br from-background to-background/50"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          {/* Animated background */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <CardContent className="p-6 text-center relative z-10">
            <div
              className={`mb-4 flex justify-center transition-all duration-300 group-hover:scale-110 ${
                skill.category === "Frontend"
                  ? "text-primary"
                  : skill.category === "Backend"
                    ? "text-secondary"
                    : skill.category === "Database"
                      ? "text-accent"
                      : skill.category === "Cloud"
                        ? "text-primary"
                        : skill.category === "Mobile"
                          ? "text-secondary"
                          : "text-accent"
              } group-hover:animate-pulse`}
            >
              {skill.icon}
            </div>
            <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors duration-300">{skill.name}</h3>
            <div className="w-full bg-muted rounded-full h-2 mb-2 overflow-hidden">
              <div
                className={`h-2 rounded-full transition-all duration-1000 ease-out group-hover:animate-pulse ${
                  skill.category === "Frontend"
                    ? "bg-primary"
                    : skill.category === "Backend"
                      ? "bg-secondary"
                      : skill.category === "Database"
                        ? "bg-accent"
                        : skill.category === "Cloud"
                          ? "bg-primary"
                          : skill.category === "Mobile"
                            ? "bg-secondary"
                            : "bg-accent"
                }`}
                style={{ width: `${skill.level}%` }}
              />
            </div>
            <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">{skill.level}%</span>
            <Badge 
              variant="outline" 
              className="mt-2 text-xs hover:bg-primary/10 hover:border-primary transition-colors duration-300"
            >
              {skill.category}
            </Badge>
          </CardContent>

          {/* Hover effect overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </Card>
      ))}
    </div>
  )
}
