export default function Section({ id, title, children, className = "", background = false }) {
  return (
    <section id={id} className={`py-20 ${background ? "bg-card/50" : ""} ${className}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {title && <h2 className="text-3xl font-bold text-center mb-12 text-balance">{title}</h2>}
        {children}
      </div>
    </section>
  )
}
