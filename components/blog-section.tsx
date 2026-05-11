import { BookOpen, ArrowRight, TrendingUp, Video, Users } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const blogPosts = [
  {
    title: "Dasar Analisa Market Forex untuk Pemula",
    description: "Pelajari dasar-dasar analisa teknikal dan fundamental dalam trading forex. Mulai dari market structure hingga support & resistance.",
    icon: TrendingUp,
    category: "Trading",
    color: "bg-green-500",
    readTime: "5 min read"
  },
  {
    title: "Tips Editing Dasar Pemula untuk Konten Media Sosial",
    description: "Panduan lengkap untuk pemula yang ingin mulai membuat konten video menarik untuk sosial media dengan tools gratis.",
    icon: Video,
    category: "Editing",
    color: "bg-pink-500",
    readTime: "4 min read"
  },
  {
    title: "Cara Membangun Personal Branding dan Koneksi",
    description: "Strategi membangun personal branding yang kuat di era digital dan cara memperluas networking secara efektif.",
    icon: Users,
    category: "Growth",
    color: "bg-purple-500",
    readTime: "6 min read"
  },
]

export function BlogSection() {
  return (
    <section id="blog" className="py-20 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 flex items-center justify-center gap-3">
          <BookOpen className="h-8 w-8 text-secondary" />
          <span>Blog & <span className="text-primary">Articles</span></span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Berbagi pengetahuan dan pengalaman dalam perjalanan belajar
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <Card 
              key={post.title} 
              className="border border-gray-100 bg-white hover:shadow-xl transition-all duration-300 group overflow-hidden"
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-12 h-12 rounded-xl ${post.color} flex items-center justify-center`}>
                    <post.icon className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-xs text-muted-foreground">{post.readTime}</span>
                </div>
                <span className={`inline-block px-2.5 py-0.5 text-xs font-medium rounded-full w-fit ${
                  post.category === "Trading" ? "bg-green-100 text-green-700" :
                  post.category === "Editing" ? "bg-pink-100 text-pink-700" :
                  "bg-purple-100 text-purple-700"
                }`}>
                  {post.category}
                </span>
                <CardTitle className="text-lg mt-2 group-hover:text-primary transition-colors">
                  {post.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {post.description}
                </CardDescription>
                <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 p-0 h-auto font-medium group/btn">
                  Read More 
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-muted-foreground text-sm">
            Coming Soon - More articles about trading, coding, and personal development
          </p>
        </div>
      </div>
    </section>
  )
}
