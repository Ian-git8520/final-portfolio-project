import { Github, Linkedin, Instagram, Twitter, Facebook, MessageCircle, Heart } from "lucide-react"

const socialLinks = [
  { icon: Github, href: "https://github.com/Ian-git8520", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/ian-njenga-65752235a/", label: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/ian_.hardings", label: "Instagram" },
  { icon: Twitter, href: "https://x.com/Iyai_Ian", label: "X/Twitter" },
  { icon: Facebook, href: "https://web.facebook.com/IanHardings1/", label: "Facebook" },
  { icon: MessageCircle, href: "https://api.whatsapp.com/send/?phone=0700455058", label: "WhatsApp" },
]

export function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <a href="#" className="text-xl font-bold text-foreground">
              <span className="text-primary">{"<"}</span>
              Ian
              <span className="text-primary">{" />"}</span>
            </a>
            <p className="text-sm text-muted-foreground mt-2">Full Stack Developer based in Kenya</p>
          </div>

          <div className="flex gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-all duration-300"
                aria-label={social.label}
              >
                <social.icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
            Built with <Heart size={14} className="text-red-500 fill-red-500" /> by Ian Njenga ©{" "}
            {new Date().getFullYear()}
          </p>
          <p className="text-xs text-muted-foreground mt-2">Turning coffee into code, one line at a time ☕</p>
        </div>
      </div>
    </footer>
  )
}
