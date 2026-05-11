import Image from "next/image"
import { User, Mail, MapPin, Phone } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 flex items-center justify-center gap-3">
          <User className="h-8 w-8 text-secondary" />
          <span>About <span className="text-primary">Me</span></span>
        </h2>

        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
          {/* Image */}
          <div className="flex-shrink-0">
            <div className="relative w-64 h-80 md:w-72 md:h-96 rounded-2xl overflow-hidden shadow-2xl border-4 border-gray-100">
              <Image
                src="https://surprising-blush-hqst2n9rqh.edgeone.app/IMG_20251226_114604.jpg"
                alt="Ahmad Mudzaky Alfarizy"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-2xl font-bold mb-2">{"I'm"} Ahmad Mudzaky Alfarizy</h3>
            <p className="text-secondary font-semibold mb-6">Accounting Student | Trader | Creative Developer</p>
            
            <p className="text-muted-foreground leading-relaxed mb-6">
              Ahmad Mudzaky Alfarizy adalah seorang pelajar SMK yang memiliki minat besar dalam dunia trading, accounting, coding, dan editing. 
              Aktif mempelajari financial market serta pengembangan skill digital kreatif untuk membangun pengalaman dan masa depan yang lebih baik. 
              Memiliki ketertarikan pada teknologi, visual editing, dan pengembangan website dengan gaya modern serta aesthetic. 
              Fokus pada proses belajar, konsistensi, dan pengembangan diri di era digital.
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-3 justify-center md:justify-start">
                <Mail className="h-5 w-5 text-secondary" />
                <span className="text-muted-foreground">ahmadmudzaky031@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 justify-center md:justify-start">
                <Phone className="h-5 w-5 text-secondary" />
                <span className="text-muted-foreground">+62 853 7808 3496</span>
              </div>
              <div className="flex items-center gap-3 justify-center md:justify-start">
                <MapPin className="h-5 w-5 text-secondary" />
                <span className="text-muted-foreground">Pekanbaru, Riau, Indonesia</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
