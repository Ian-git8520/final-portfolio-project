export function AboutSection() {
  const highlights = [
    { emoji: "🔭", text: "Currently working on Full Stack Web Applications" },
    { emoji: "🌱", text: "Learning Advanced Flask & React" },
    { emoji: "💬", text: "Ask me about Python, JavaScript, Flask, Git" },
    { emoji: "⚡", text: "Fun fact: I love turning coffee into code ☕" },
  ]

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/10 rounded-2xl blur-xl" />
            <div className="relative bg-card border border-border rounded-2xl p-8 space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="w-3 h-3 rounded-full bg-green-500" />
                <span className="font-mono text-xs text-muted-foreground ml-2">about.tsx</span>
              </div>
              <pre className="font-mono text-sm text-muted-foreground overflow-x-auto">
                <code>{`const developer = {
  name: "Ian Njenga",
  role: "Full Stack Developer",
  location: "Kenya 🇰🇪",
  education: "Software Engineering",
  passions: [
    "Web Development",
    "Problem Solving",
    "Clean Code",
    "Continuous Learning"
  ],
  currentFocus: "Flask & React"
};`}</code>
              </pre>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-primary font-mono text-sm tracking-wider">GET TO KNOW ME</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">About Me</h2>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              I'm a passionate developer focused on building innovative solutions and learning new technologies. I enjoy
              working on both frontend and backend development, creating seamless user experiences and robust systems.
            </p>

            <div className="space-y-4">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-start gap-3 group">
                  <span className="text-xl group-hover:scale-110 transition-transform">{item.emoji}</span>
                  <p className="text-muted-foreground group-hover:text-foreground transition-colors">{item.text}</p>
                </div>
              ))}
            </div>

            <a
              href="mailto:ianharding8520@gmail.com"
              className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
            >
              📫 ianharding8520@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
