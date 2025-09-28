export function StatsSection() {
  const stats = [
    { number: "15,000+", label: "Students Enrolled", description: "Active learners across all programs" },
    { number: "98%", label: "Success Rate", description: "Students achieving their goals" },
    { number: "500+", label: "Expert Faculty", description: "Industry professionals and academics" },
    { number: "50+", label: "Programs", description: "Diverse fields of study" },
  ]

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center space-y-2">
              <div className="text-3xl lg:text-4xl font-bold text-primary">{stat.number}</div>
              <div className="font-semibold text-foreground">{stat.label}</div>
              <div className="text-sm text-muted-foreground">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
