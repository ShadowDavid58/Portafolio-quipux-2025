"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import Navbar from "@/components/Navbar"
import HomeIntro from "@/components/HomeIntro"
import Section from "@/components/Section"
import Skills from "@/components/Skills"
import Tarjetas from "@/components/Tarjetas"
import Experience from "@/components/Experience"
import Education from "@/components/Education"
import Hobbies from "@/components/Hobbies"
import ContactInfo from "@/components/ContactInfo"
import Footer from "@/components/Footer"

export default function DeveloperPortfolio() {
  const [activeSection, setActiveSection] = useState("inicio")

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["inicio", "sobre-mi", "habilidades", "proyectos", "experiencia", "educacion", "hobbies", "contacto"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar activeSection={activeSection} scrollToSection={scrollToSection} />

      <HomeIntro scrollToSection={scrollToSection} />

      {/* About Section */}
      <Section id="sobre-mi" title="Sobre Mí" background={true} className="relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 right-10 w-32 h-32 border border-primary/20 rounded-full animate-spin-slow"></div>
          <div className="absolute bottom-10 left-10 w-24 h-24 border border-secondary/20 rounded-full animate-spin-slow delay-1000"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-primary/10 rounded-full animate-float"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="relative group animate-fade-in-left">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg blur-xl group-hover:blur-2xl transition-all duration-300 animate-glow"></div>
            <img
              src="/David.jpeg"
              alt="Desarrollador Full Stack"
              className="rounded-lg shadow-lg w-full relative z-10 group-hover:scale-105 transition-transform duration-300 hover-lift"
            />
          </div>
          <div className="animate-fade-in-right">
            <p className="text-lg text-muted-foreground mb-6 text-pretty">
              Soy un desarrollador Full Stack apasionado con más de 5 años de experiencia
              creando aplicaciones web y móviles innovadoras. Me especializo en React, Node.js y tecnologías cloud.
            </p>
            <p className="text-lg text-muted-foreground mb-6 text-pretty">
              Mi enfoque se centra en crear soluciones escalables y experiencias de usuario excepcionales,
              siempre buscando las mejores prácticas y tecnologías emergentes.
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30 hover-glow">
                Full Stack
              </Badge>
              <Badge variant="secondary" className="bg-secondary/20 text-secondary border-secondary/30 hover-glow">
                React
              </Badge>
              <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30 hover-glow">
                Node.js
              </Badge>
              <Badge variant="secondary" className="bg-secondary/20 text-secondary border-secondary/30 hover-glow">
                AWS
              </Badge>
            </div>
          </div>
        </div>
      </Section>

      <Section id="habilidades" title="Especialidades Técnicas">
        <Skills />
      </Section>

      <Section id="proyectos" title="Proyectos Destacados" background={true}>
        <Tarjetas />
      </Section>

      <Section id="experiencia" title="Experiencia Profesional">
        <Experience />
      </Section>

      <Section id="educacion" title="Educación y Certificaciones" background={true}>
        <Education />
      </Section>

      <Section id="hobbies" title="Pasatiempos e Intereses">
        <Hobbies />
      </Section>

      <ContactInfo />
      <Footer />
    </div>
  )
}
