"use client"

import { Github, Linkedin, Instagram, Twitter, Facebook, MessageCircle, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

const socialLinks = [
  { icon: Github, href: "https://github.com/Ian-git8520", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/ian-njenga-65752235a/", label: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/ian_.hardings", label: "Instagram" },
  { icon: Twitter, href: "https://x.com/Iyai_Ian", label: "X/Twitter" },
  { icon: Facebook, href: "https://web.facebook.com/IanHardings1/", label: "Facebook" },
  { icon: MessageCircle, href: "https://api.whatsapp.com/send/?phone=0700455058", label: "WhatsApp" },
]

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse-glow"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-6 text-center md:text-left">
          <div className="space-y-2">
            <p className="text-primary font-mono text-sm tracking-wider">Hello, World! I'm</p>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground text-balance">Ian Njenga</h1>
            <h2 className="text-xl md:text-2xl text-muted-foreground font-medium">Full Stack Developer</h2>
          </div>

          <p className="text-muted-foreground max-w-md mx-auto md:mx-0 leading-relaxed">
            I build accessible, pixel-perfect digital experiences for the web. Passionate about turning coffee into code
            and ideas into reality.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button asChild size="lg" className="font-medium">
              <a href="#projects">View My Work</a>
            </Button>
            <Button asChild variant="outline" size="lg" className="font-medium bg-transparent">
              <a href="#contact">Get In Touch</a>
            </Button>
            <Button asChild variant="secondary" size="lg" className="font-medium">
              <a href="/resume" target="_blank" rel="noreferrer">
                <Download className="mr-2 h-4 w-4" />
                Download CV
              </a>
            </Button>
          </div>

          <div className="flex gap-4 justify-center md:justify-start pt-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-all duration-300"
                aria-label={social.label}
              >
                <social.icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl animate-pulse-glow" />
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-2 border-primary/50 overflow-hidden animate-float">
              <img src="/images/background.jpg" alt="Ian Njenga" className="w-full h-full object-cover object-top" />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-card border border-border rounded-lg p-3 shadow-lg">
              <span className="font-mono text-sm text-primary">☕ → 💻</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
          </svg>
        </a>
      </div>
    </section>
  )
}
