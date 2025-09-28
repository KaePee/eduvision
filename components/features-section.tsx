import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Users, Award, Laptop } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: BookOpen,
      title: "World-Class Curriculum",
      description:
        "Cutting-edge programs designed by industry experts and leading academics to prepare you for tomorrow's challenges.",
    },
    {
      icon: Users,
      title: "Expert Faculty",
      description:
        "Learn from renowned professors and industry professionals who bring real-world experience to the classroom.",
    },
    {
      icon: Award,
      title: "Proven Results",
      description:
        "Our graduates consistently achieve outstanding outcomes with 98% job placement rate within 6 months.",
    },
    {
      icon: Laptop,
      title: "Modern Technology",
      description: "State-of-the-art facilities and cutting-edge technology to enhance your learning experience.",
    },
  ]

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance">Why Choose EduVision Academy?</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
            We provide everything you need to succeed in your educational journey and beyond.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 border-border hover:border-primary/20"
            >
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg text-balance">{feature.title}</h3>
                <p className="text-muted-foreground text-pretty leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
