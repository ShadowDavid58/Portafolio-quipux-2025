import { Shield, Brain } from "lucide-react"

export default function Footer() {
  return (
    <footer className="py-8 border-t border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-muted-foreground flex items-center justify-center gap-2">
          © 2024 AI Security Specialist. Protegiendo el futuro digital
          <Shield className="h-4 w-4 text-primary" />
          <Brain className="h-4 w-4 text-secondary" />
        </p>
      </div>
    </footer>
  )
}
