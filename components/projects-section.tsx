import Image from "next/image"
import { ExternalLink, Code, FolderGit2, Palette, TrendingUp, Globe } from "lucide-react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const projects = [
  {
    name: "Personal Portfolio Website",
    desc: "Website pribadi modern yang menampilkan skill, pengalaman, trading journey, serta project digital dengan tampilan aesthetic dan profesional.",
    techStack: ["HTML", "CSS", "JavaScript", "JSON"],
    icon: Globe,
    color: "from-blue-500 to-cyan-500",
    link: "#",
    code: "#",
    status: "Live"
  },
  {
    name: "Trading Journal & Analisa",
    desc: "Dokumentasi perjalanan trading forex dengan fokus pada analisa teknikal XAUUSD dan BTCUSD menggunakan berbagai metode.",
    techStack: ["Market Structure", "Support Resistance", "Price Action"],
    icon: TrendingUp,
    color: "from-green-500 to-emerald-500",
    link: "#",
    code: "#",
    status: "Ongoing"
  },
  {
    name: "Content Editing Gallery",
    desc: "Membuat berbagai desain visual modern dengan konsep clean, dark aesthetic, dan premium style untuk sosial media serta branding digital.",
    techStack: ["Alight Motion", "CapCut", "Canva", "PixelLab"],
    icon: Palette,
    color: "from-pink-500 to-rose-500",
    link: "#",
    code: "#",
    status: "Gallery"
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-white flex items-center justify-center gap-3">
          <FolderGit2 className="h-8 w-8" />
          <span>Projects & <span className="text-primary">Portfolio</span></span>
        </h2>
        <p className="text-center text-white/70 mb-12 max-w-2xl mx-auto">
          Berbagai project dan karya yang telah dibuat
        </p>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {projects.map((project) => (
            <Card key={project.name} className="border-0 bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 text-white group">
              <CardHeader>
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                    <project.icon className="h-6 w-6 text-white" />
                  </div>
                  <span className={`px-2.5 py-0.5 text-xs font-medium rounded-full ${
                    project.status === "Live" ? "bg-green-500/20 text-green-300" :
                    project.status === "Ongoing" ? "bg-yellow-500/20 text-yellow-300" :
                    "bg-pink-500/20 text-pink-300"
                  }`}>
                    {project.status}
                  </span>
                </div>
                <CardTitle className="text-xl text-white">{project.name}</CardTitle>
                <CardDescription className="text-white/70">
                  {project.desc}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="px-2 py-0.5 bg-white/10 rounded text-xs text-white/80">
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="gap-3">
                <Button variant="outline" size="sm" asChild className="border-white/30 text-white hover:bg-white/20 hover:text-white">
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Demo
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild className="border-white/30 text-white hover:bg-white/20 hover:text-white">
                  <a href={project.code} target="_blank" rel="noopener noreferrer">
                    <Code className="mr-2 h-4 w-4" />
                    Kode
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Before/After Analysis */}
        <Card className="border-0 bg-white/10 backdrop-blur-sm text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl text-white">
              <TrendingUp className="h-5 w-5 text-green-400" />
              Analisa Teknikal XAUUSD (Before/After)
            </CardTitle>
            <CardDescription className="text-white/70">
              Market Structure + Support Resistance + Candle Range Theory
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-white/80 text-sm mb-4">
              Fokus pada analisa market forex menggunakan market structure, support resistance, momentum harga, serta validasi entry menggunakan beberapa metode teknikal. Mengutamakan risk management dan disiplin untuk menjaga konsistensi trading.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative aspect-video rounded-xl overflow-hidden bg-black/20">
                <Image
                  src="https://inevitable-lavender-maezii6tjz.edgeone.app/Screenshot_20260508_203833.jpg"
                  alt="Before Analysis - XAUUSD"
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <p className="text-white text-sm font-medium">Sebelum analisa</p>
                </div>
              </div>
              <div className="relative aspect-video rounded-xl overflow-hidden bg-black/20">
                <Image
                  src="https://mushy-lavender-2oadxtslxj.edgeone.app/Screenshot_20260508_221549.jpg"
                  alt="After Analysis - XAUUSD"
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <p className="text-white text-sm font-medium">Setelah analisa (struktur & level)</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
