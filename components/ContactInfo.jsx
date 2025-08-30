import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail } from "lucide-react"

export default function ContactInfo() {
  return (
    <section id="contacto" className="py-20 bg-card/50 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-3xl font-bold mb-8 text-balance">¿Colaboramos en Seguridad IA?</h2>
        <p className="text-xl text-muted-foreground mb-8 text-pretty">
          Estoy disponible para proyectos de inteligencia artificial aplicada a ciberseguridad y consultoría
          especializada.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <Button size="lg" asChild className="bg-primary hover:bg-primary/90 group">
            <a href="mailto:ai.security@developer.com">
              <Mail className="h-5 w-5 mr-2 group-hover:animate-pulse" />
              Enviar Email
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
          >
            <a href="#" target="_blank" rel="noopener noreferrer">
              <Linkedin className="h-5 w-5 mr-2" />
              LinkedIn
            </a>
          </Button>
        </div>
        <div className="flex justify-center space-x-6">
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors group">
            <Github className="h-8 w-8 group-hover:animate-pulse" />
          </a>
          <a href="#" className="text-muted-foreground hover:text-secondary transition-colors group">
            <Linkedin className="h-8 w-8 group-hover:animate-pulse" />
          </a>
          <a
            href="mailto:ai.security@developer.com"
            className="text-muted-foreground hover:text-primary transition-colors group"
          >
            <Mail className="h-8 w-8 group-hover:animate-pulse" />
          </a>
        </div>
      </div>
    </section>
  )
}
