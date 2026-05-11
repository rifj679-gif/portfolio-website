import { Clock, Palette, TrendingUp, GraduationCap, Target, Sparkles } from "lucide-react"

const timelineEvents = [
  {
    year: "2019",
    title: "Awal Terjun ke Dunia Editing",
    description: "Mulai mengenal dan belajar editing video serta desain grafis. Awal mula ketertarikan pada konten kreatif dan visual.",
    icon: Palette,
    color: "bg-pink-500",
    status: "2019 - Sekarang"
  },
  {
    year: "2023",
    title: "Masuk SMK Akuntansi",
    description: "Memulai pendidikan formal di SMK jurusan Akuntansi. Menggabungkan passion kreatif dengan pendidikan formal.",
    icon: GraduationCap,
    color: "bg-purple-500",
    status: "2023 - 2026 (Lulus)"
  },
  {
    year: "2024",
    title: "Awal Terjun ke Dunia Trading",
    description: "Mulai mempelajari forex trading secara serius. Fokus pada analisa teknikal XAUUSD dan pengembangan strategi trading.",
    icon: TrendingUp,
    color: "bg-green-500",
    status: "2024 - Sekarang"
  },
  {
    year: "2024",
    title: "Belajar Web Development",
    description: "Mempelajari HTML, CSS, JavaScript dan mulai membangun website. Mengembangkan skill digital development.",
    icon: Target,
    color: "bg-blue-500",
    status: "2024 - Sekarang"
  },
  {
    year: "2025",
    title: "Fokus Personal Branding & Growth",
    description: "Fokus membangun personal branding dan konten edukasi. Konsisten dalam pengembangan skill digital.",
    icon: Sparkles,
    color: "bg-secondary",
    status: "Present"
  },
]

export function TimelineSection() {
  return (
    <section id="timeline" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 flex items-center justify-center gap-3">
          <Clock className="h-8 w-8 text-secondary" />
          <span>My <span className="text-primary">Journey</span></span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Perjalanan hidup dan milestone dalam pengembangan diri
        </p>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary transform md:-translate-x-1/2" />

            {/* Timeline Items */}
            <div className="space-y-8">
              {timelineEvents.map((event, index) => (
                <div
                  key={index}
                  className={`relative flex items-start gap-6 md:gap-0 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Content */}
                  <div className={`flex-1 ml-12 md:ml-0 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <div className="bg-gray-50 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                      <div className="flex items-center gap-2 mb-2 justify-start md:justify-end">
                        {index % 2 !== 0 && <span className="md:hidden" />}
                        <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full">
                          {event.year}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {event.status}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-foreground mb-2">{event.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{event.description}</p>
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 flex items-center justify-center">
                    <div className={`w-8 h-8 rounded-full ${event.color} flex items-center justify-center shadow-lg`}>
                      <event.icon className="h-4 w-4 text-white" />
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
