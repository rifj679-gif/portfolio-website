import { Briefcase, Calendar } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const experiences = [
  {
    company: "Self Employed",
    title: "Trader & Content Creator",
    date: "2023 - Present",
    desc: "Membuat konten edukasi forex & analisa XAUUSD di TikTok/IG.",
  },
  {
    company: "Freelance",
    title: "Web Developer",
    date: "2024 - Present",
    desc: "Membangun website personal & portofolio dengan HTML/CSS/JS.",
  },
  {
    company: "Self Employed",
    title: "Video Editor & Designer",
    date: "2024 - Present",
    desc: "Mendesain poster, thumbnail, dan video untuk personal branding.",
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 flex items-center justify-center gap-3">
          <Briefcase className="h-8 w-8 text-secondary" />
          <span>Experience</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {experiences.map((exp) => (
            <Card 
              key={exp.title} 
              className="border border-gray-100 bg-white hover:shadow-xl transition-all duration-300 group"
            >
              <CardHeader className="pb-2">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-3 group-hover:bg-secondary/20 transition-colors">
                  <Briefcase className="h-5 w-5 text-secondary" />
                </div>
                <p className="text-sm font-medium text-secondary">{exp.company}</p>
                <CardTitle className="text-lg">{exp.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="flex items-center gap-2 text-muted-foreground mb-3">
                  <Calendar className="h-4 w-4" />
                  {exp.date}
                </CardDescription>
                <p className="text-muted-foreground text-sm leading-relaxed">{exp.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
