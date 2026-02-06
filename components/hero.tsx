import { ArrowDown } from 'lucide-react'

export default function Hero() {
  return (
    <section className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full text-center">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-balance">
          Sahand Soleimani
        </h1>
        <p className="text-lg sm:text-xl text-foreground/70 mb-12 text-balance max-w-2xl mx-auto leading-relaxed">
          Final-year Mathematics and Physics student at Allameh Amini NODET High School (National Organization for Development of Exceptional Talents).
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a
            href="#projects"
            className="px-8 py-3 bg-foreground text-background font-medium rounded-lg hover:opacity-80 smooth-transition inline-block"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border border-foreground text-foreground font-medium rounded-lg hover:bg-foreground/5 smooth-transition inline-block"
          >
            Get In Touch
          </a>
        </div>
        <div className="flex justify-center animate-bounce">
          <a href="#about" className="text-foreground/50 hover:text-foreground smooth-transition">
            <ArrowDown className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  )
}
