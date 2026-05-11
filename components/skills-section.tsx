"use client"

import Image from "next/image"
import { Monitor } from "lucide-react"

// Web Development Tools dengan logo URLs
const webDevTools = [
  { name: "HTML5", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS3", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "JSON", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/json/json-original.svg" },
  { name: "VS Code", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
  { name: "Firebase", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
  { name: "Canva", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg" },
]

// Trading Tools
const tradingTools = [
  { name: "MetaTrader 5", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/MetaTrader_5.svg/1200px-MetaTrader_5.svg.png" },
  { name: "TradingView", logo: "https://static.tradingview.com/static/images/logo-preview.png" },
]

// Editing Tools
const editingTools = [
  { name: "Alight Motion", logo: "https://play-lh.googleusercontent.com/H60ue6Z7K7ePt28xZRJqYtYFMgQqKKjAJQzWmVVNVqwRvU5mJ1s8cGhNVMm9qKOqQw" },
  { name: "CapCut", logo: "https://sf16-va.tiktokcdn.com/obj/eden-va2/uvpfLxnZBJ3p/ljhwZthlaukjlkulzlp/icon_capcut.png" },
  { name: "Wink", logo: "https://play-lh.googleusercontent.com/qHXUUa2KmMCdWMeC5Sd6HO-a8T5j6beFHrXMJXLNJVFIgfP4BwKj_u8CcZSbYl6LbXQ" },
  { name: "Canva", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg" },
  { name: "PixelLab", logo: "https://play-lh.googleusercontent.com/qs7KvW6VqGD31bPrK4oVDk4_-xWqN6gBvgYNlVV5ey_x6n3z9bvmWIqtMIEFXxDI3A" },
  { name: "PicsArt", logo: "https://play-lh.googleusercontent.com/7b0X5b-Nw_CQdRVDGsYzp8MHEwb1x8RQG5WXprJEJ1HGHNdE-CcOPKLjCNjVRhQvYQ" },
]

// Brokers
const brokers = [
  { name: "HFM", logo: "https://www.hfm.com/hfeu/media/hfm-logo.svg" },
  { name: "Exness", logo: "https://d33wubrfki0l68.cloudfront.net/5d195cc05aa5e0a67d2dd1e2b43d0a5f48a7692a/ec2d0/images/exness-logo.svg" },
  { name: "XM", logo: "https://www.xm.com/Assets/Images/xm-logo.svg" },
  { name: "Headway", logo: "https://hw.forex/images/logo.svg" },
]

interface SkillCardProps {
  name: string
  logo: string
}

function SkillCard({ name, logo }: SkillCardProps) {
  return (
    <div className="bg-[#1a1a2e] rounded-xl p-4 flex flex-col items-center justify-center gap-3 hover:scale-105 transition-transform duration-300 border border-white/5 hover:border-primary/30 min-h-[120px]">
      <div className="w-12 h-12 relative flex items-center justify-center">
        <Image
          src={logo}
          alt={name}
          width={48}
          height={48}
          className="object-contain"
          unoptimized
        />
      </div>
      <span className="text-white text-sm font-medium text-center">{name}</span>
    </div>
  )
}

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-white flex items-center justify-center gap-3">
          <Monitor className="h-8 w-8" />
          <span>Skills & <span className="text-primary">Abilities</span></span>
        </h2>
        <p className="text-center text-white/70 mb-12 max-w-2xl mx-auto">
          Berbagai kemampuan yang terus saya kembangkan untuk membangun masa depan yang lebih baik
        </p>

        {/* Web Development */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-400" />
            Web Development
          </h3>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-4">
              {webDevTools.map((tool) => (
                <SkillCard key={tool.name} name={tool.name} logo={tool.logo} />
              ))}
            </div>
          </div>
        </div>

        {/* Trading */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400" />
            Trading
          </h3>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
            <div className="mb-6">
              <p className="text-white/60 text-sm mb-3">Platforms</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {tradingTools.map((tool) => (
                  <SkillCard key={tool.name} name={tool.name} logo={tool.logo} />
                ))}
              </div>
            </div>
            <div className="mb-6">
              <p className="text-white/60 text-sm mb-3">Brokers</p>
              <div className="flex flex-wrap gap-3">
                {brokers.map((broker) => (
                  <span key={broker.name} className="px-4 py-2 bg-green-500/20 rounded-full text-green-300 text-sm border border-green-500/30">
                    {broker.name}
                  </span>
                ))}
              </div>
            </div>
            <div className="mb-6">
              <p className="text-white/60 text-sm mb-3">Metode Teknikal</p>
              <div className="flex flex-wrap gap-2">
                {["Market Structure", "Support & Resistance", "Risk Management", "Price Action", "Psychology Trading", "Alchemist MSNR", "Candle Range Theory", "Fibonacci"].map((method) => (
                  <span key={method} className="px-3 py-1.5 bg-white/10 rounded-full text-white/80 text-sm border border-white/10">
                    {method}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-white/60 text-sm mb-3">Instrumen Favorit</p>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-yellow-500/20 rounded-full text-yellow-300 text-sm border border-yellow-500/30">
                  XAUUSD (Gold)
                </span>
                <span className="px-4 py-2 bg-orange-500/20 rounded-full text-orange-300 text-sm border border-orange-500/30">
                  BTCUSD (Bitcoin)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Editing & Design */}
        <div>
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-pink-400" />
            Editing & Design
          </h3>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
            <div className="mb-6">
              <p className="text-white/60 text-sm mb-3">Tools</p>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
                {editingTools.map((tool) => (
                  <SkillCard key={tool.name} name={tool.name} logo={tool.logo} />
                ))}
              </div>
            </div>
            <div className="mb-6">
              <p className="text-white/60 text-sm mb-3">Video Editing</p>
              <div className="flex flex-wrap gap-2">
                {["Cinematic Editing", "Aesthetic Video", "Trading Content", "Motion Text", "Social Media Reels"].map((type) => (
                  <span key={type} className="px-3 py-1.5 bg-pink-500/20 rounded-full text-pink-300 text-sm border border-pink-500/30">
                    {type}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-white/60 text-sm mb-3">Design</p>
              <div className="flex flex-wrap gap-2">
                {["Poster Design", "Social Media Design", "Thumbnail Design", "Aesthetic Editing", "Color Grading", "Visual Branding"].map((type) => (
                  <span key={type} className="px-3 py-1.5 bg-purple-500/20 rounded-full text-purple-300 text-sm border border-purple-500/30">
                    {type}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
