import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Software Engineer at Google",
      program: "Computer Science & AI",
      content:
        "EduVision Academy transformed my career. The hands-on projects and expert mentorship prepared me perfectly for the tech industry.",
      rating: 5,
      image: "/professional-woman-smiling.png",
    },
    {
      name: "Marcus Johnson",
      role: "Creative Director at Nike",
      program: "Digital Arts & Design",
      content:
        "The creative freedom and cutting-edge tools at EduVision helped me develop a unique artistic voice that stands out in the industry.",
      rating: 5,
      image: "/creative-professional-man.png",
    },
    {
      name: "Emily Rodriguez",
      role: "Startup Founder",
      program: "Business Administration",
      content:
        "The entrepreneurship focus and real-world case studies gave me the confidence and skills to launch my own successful company.",
      rating: 5,
      image: "/professional-woman-entrepreneur.png",
    },
  ]

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance">What Our Graduates Say</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
            Hear from our successful alumni who are making their mark in the world.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 border-border hover:border-primary/20"
            >
              <CardContent className="p-6 space-y-6">
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current text-accent" />
                  ))}
                </div>

                <blockquote className="text-muted-foreground text-pretty leading-relaxed">
                  "{testimonial.content}"
                </blockquote>

                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    <div className="text-xs text-primary">{testimonial.program}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
