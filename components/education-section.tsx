import { GraduationCap, Calendar, CheckCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const education = [
  {
    title: "SMK Jurusan Akuntansi",
    institution: "SMK Negeri",
    period: "2023 - Sekarang",
    status: "Masih Belajar",
    statusColor: "text-green-600 bg-green-100",
  },
  {
    title: "Self-Learning Trading",
    institution: "Financial Market Education",
    period: "2023 - Sekarang",
    status: "Ongoing",
    statusColor: "text-blue-600 bg-blue-100",
  },
  {
    title: "Web Development",
    institution: "Self-taught & Online Courses",
    period: "2024 - Sekarang",
    status: "Completed Basics",
    statusColor: "text-purple-600 bg-purple-100",
  },
]

export function EducationSection() {
  return (
    <section id="education" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 flex items-center justify-center gap-3">
          <GraduationCap className="h-8 w-8 text-secondary" />
          <span>My <span className="text-primary">Education</span></span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Education is not the learning of facts, but the training of the mind to think.
        </p>

        <div className="max-w-3xl mx-auto space-y-6">
          {education.map((edu) => (
            <Card 
              key={edu.title} 
              className="border border-gray-100 bg-white hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <CardHeader className="pb-2">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div>
                    <CardTitle className="text-lg md:text-xl text-foreground">{edu.title}</CardTitle>
                    <CardDescription className="text-secondary font-medium mt-1">
                      {edu.institution}
                    </CardDescription>
                  </div>
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${edu.statusColor} w-fit`}>
                    <CheckCircle className="h-3 w-3" />
                    {edu.status}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <Calendar className="h-4 w-4" />
                  {edu.period}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
