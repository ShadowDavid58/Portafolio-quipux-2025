"use client"

import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, ChevronDown, Code, Database, Globe, Smartphone } from "lucide-react"

export default function HomeIntro({ scrollToSection }) {
  return (
    <section id="inicio" className="pt-16 min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-accent/10 rounded-full blur-2xl animate-float"></div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="animate-fade-in-up">
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-4 text-primary">
              <Code className="h-12 w-12 animate-bounce-gentle" />
              <Database className="h-12 w-12 animate-bounce-gentle" style={{ animationDelay: '0.5s' }} />
              <Globe className="h-12 w-12 animate-bounce-gentle" style={{ animationDelay: '1s' }} />
              <Smartphone className="h-12 w-12 animate-bounce-gentle" style={{ animationDelay: '1.5s' }} />
            </div>
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold text-balance mb-6">
            Desarrollador <span className="gradient-text">Full Stack</span>{" "}
            <span className="text-secondary">Innovador</span>
          </h1>
          <p className="text-xl sm:text-2xl text-muted-foreground mb-8 text-pretty">
            Creando experiencias digitales excepcionales con tecnologías modernas y soluciones escalables
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              size="lg"
              onClick={() => scrollToSection("proyectos")}
              className="bg-primary hover:bg-primary/90 group hover-lift"
            >
              <Code className="h-5 w-5 mr-2 group-hover:animate-pulse" />
              Ver Proyectos
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("contacto")}
              className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground hover-lift"
            >
              Contactar
            </Button>
          </div>
          <div className="flex justify-center space-x-6">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 transform duration-300">
              <Github className="h-6 w-6" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-secondary transition-colors hover:scale-110 transform duration-300">
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href="mailto:developer@portfolio.com"
              className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 transform duration-300"
            >
              <Mail className="h-6 w-6" />
            </a>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors cursor-pointer" 
            onClick={() => scrollToSection("sobre-mi")} />
        </div>
      </div>
    </section>
  )
}
