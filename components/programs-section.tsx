import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Users, Star } from "lucide-react"

export function ProgramsSection() {
  const programs = [
    {
      title: "Computer Science & AI",
      duration: "4 years",
      students: "2,500+",
      rating: "4.9",
      description:
        "Master the fundamentals of computer science with specializations in artificial intelligence, machine learning, and software engineering.",
      highlights: ["AI & Machine Learning", "Software Development", "Data Science", "Cybersecurity"],
      popular: true,
    },
    {
      title: "Business Administration",
      duration: "4 years",
      students: "3,200+",
      rating: "4.8",
      description:
        "Develop leadership skills and business acumen with our comprehensive MBA-prep program and real-world case studies.",
      highlights: ["Leadership", "Finance", "Marketing", "Entrepreneurship"],
      popular: false,
    },
    {
      title: "Digital Arts & Design",
      duration: "3 years",
      students: "1,800+",
      rating: "4.9",
      description:
        "Unleash your creativity with cutting-edge design tools and techniques in our state-of-the-art creative studios.",
      highlights: ["UI/UX Design", "3D Modeling", "Animation", "Graphic Design"],
      popular: false,
    },
  ]

  return (
    <section id="programs" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance">Explore Our Programs</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
            Choose from our diverse range of programs designed to prepare you for the careers of tomorrow.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <Card
              key={index}
              className="relative group hover:shadow-xl transition-all duration-300 border-border hover:border-primary/20"
            >
              {program.popular && (
                <Badge className="absolute -top-3 left-6 bg-accent text-accent-foreground">Most Popular</Badge>
              )}

              <CardHeader className="space-y-4">
                <CardTitle className="text-xl text-balance">{program.title}</CardTitle>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {program.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {program.students}
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-current text-accent" />
                    {program.rating}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <p className="text-muted-foreground text-pretty leading-relaxed">{program.description}</p>

                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Program Highlights:</h4>
                  <div className="flex flex-wrap gap-2">
                    {program.highlights.map((highlight, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {highlight}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button className="w-full group-hover:bg-primary/90 transition-colors">Learn More</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
