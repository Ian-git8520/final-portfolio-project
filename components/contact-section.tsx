"use client"

import type React from "react"

import { useState } from "react"
import { Mail, MapPin, Send, Github, Linkedin, Instagram, Twitter, Facebook, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const contactInfo = [
  { icon: Mail, label: "Email", value: "ianharding8520@gmail.com", href: "mailto:ianharding8520@gmail.com" },
  { icon: MapPin, label: "Location", value: "Kenya 🇰🇪", href: "#" },
]

const socialLinks = [
  { icon: Github, href: "https://github.com/Ian-git8520", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/ian-njenga-65752235a/", label: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/ian_.hardings", label: "Instagram" },
  { icon: Twitter, href: "https://x.com/Iyai_Ian", label: "X/Twitter" },
  { icon: Facebook, href: "https://web.facebook.com/IanHardings1/", label: "Facebook" },
  { icon: MessageCircle, href: "https://api.whatsapp.com/send/?phone=0700455058", label: "WhatsApp" },
]

export function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000))
    window.location.href = `mailto:ianharding8520@gmail.com?subject=Message from ${formData.name}&body=${formData.message}`
    setIsSubmitting(false)
  }

  return (
    <section id="contact" className="py-24 px-6 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <p className="text-primary font-mono text-sm tracking-wider">GET IN TOUCH</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Let's Work Together</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind or just want to say hi? Feel free to reach out!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="space-y-6">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl hover:border-primary/50 transition-all duration-300 group"
                >
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <item.icon size={24} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                    <p className="font-medium text-foreground">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div>
              <p className="text-sm text-muted-foreground mb-4">Connect with me</p>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-card border border-border rounded-lg hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon size={20} className="text-muted-foreground hover:text-primary" />
                  </a>
                ))}
              </div>
            </div>

            <div className="p-6 bg-card border border-border rounded-xl">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm text-muted-foreground">Available for freelance work</span>
              </div>
              <p className="text-foreground font-medium">
                I'm currently open to new opportunities and exciting projects.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Name
                </label>
                <Input
                  id="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-card"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bg-card"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  placeholder="Tell me about your project..."
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  className="bg-card resize-none"
                />
              </div>
            </div>
            <Button type="submit" size="lg" className="w-full font-medium" disabled={isSubmitting}>
              {isSubmitting ? (
                "Sending..."
              ) : (
                <>
                  Send Message <Send size={18} className="ml-2" />
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
