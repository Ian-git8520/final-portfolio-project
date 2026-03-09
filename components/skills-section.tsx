"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

const skillCategories = [
  {
    title: "Languages",
    skills: [
      { name: "Python", icon: "<ion-icon name="logo-python"></ion-icon>
", level: 90 },
      { name: "JavaScript", icon: "<ion-icon name="logo-javascript"></ion-icon>", level: 85 },
      { name: "TypeScript", icon: "<i class="fa-brands fa-typescript"></i>", level: 75 },
      { name: "HTML5", icon: "<ion-icon name="logo-html5"></ion-icon>", level: 95 },
      { name: "CSS3", icon: "<i class="fa-brands fa-css"></i>", level: 90 },
    ],
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      { name: "Flask", icon: "🌶️", level: 85 },
      { name: "React", icon: "⚛️", level: 80 },
      { name: "Node.js", icon: "💚", level: 75 },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "SQLite", icon: "📦", level: 85 },
      { name: "PostgreSQL", icon: "🐘", level: 80 },
    ],
  },
  {
    title: "Tools & Technologies",
    skills: [
      { name: "Git", icon: "📂", level: 90 },
      { name: "GitHub", icon: "🐙", level: 90 },
      { name: "VS Code", icon: "💻", level: 95 },
      { name: "Postman", icon: "📮", level: 85 },
    ],
  },
]

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState(0)

  return (
    <section id="skills" className="py-24 px-6 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <p className="text-primary font-mono text-sm tracking-wider">WHAT I WORK WITH</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Tech Stack</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A collection of tools and technologies I use to bring ideas to life
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {skillCategories.map((category, index) => (
            <button
              key={category.title}
              onClick={() => setActiveCategory(index)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                activeCategory === index
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80",
              )}
            >
              {category.title}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillCategories[activeCategory].skills.map((skill, index) => (
            <div
              key={skill.name}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300 group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-4 mb-4">
                <span className="text-3xl group-hover:scale-110 transition-transform">{skill.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{skill.name}</h3>
                  <p className="text-sm text-muted-foreground">{skill.level}% proficiency</p>
                </div>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-1000"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "2+", label: "Years Experience" },
            { value: "15+", label: "Projects Completed" },
            { value: "5+", label: "Technologies" },
            { value: "∞", label: "Cups of Coffee" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
