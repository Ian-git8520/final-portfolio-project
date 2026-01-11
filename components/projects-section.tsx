"use client"

import { ExternalLink, Github, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "Full Stack Web App",
    description:
      "A comprehensive web application built with Flask and React, featuring user authentication, database integration, and responsive design.",
    image: "/full-stack-web-application-dashboard-dark-theme.jpg",
    tags: ["Python", "Flask", "React", "PostgreSQL"],
    github: "https://github.com/Ian-git8520",
    live: "#",
    featured: true,
  },
  {
    title: "Task Management System",
    description:
      "A productivity app for managing tasks and projects with real-time updates and collaborative features.",
    image: "/task-management-app-interface-dark-theme.jpg",
    tags: ["JavaScript", "Node.js", "SQLite"],
    github: "https://github.com/Ian-git8520",
    live: "#",
  },
  {
    title: "Portfolio Website",
    description:
      "A responsive portfolio website showcasing my projects and skills with modern animations and clean design.",
    image: "/portfolio-website-dark-theme-modern.jpg",
    tags: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/Ian-git8520/my-portfolio",
    live: "https://my-portfolio-three-eta-47.vercel.app",
  },
  {
    title: "API Integration Project",
    description: "RESTful API development with Flask, featuring comprehensive documentation and secure endpoints.",
    image: "/api-documentation-interface-dark-theme.jpg",
    tags: ["Python", "Flask", "Postman"],
    github: "https://github.com/Ian-git8520",
    live: "#",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <p className="text-primary font-mono text-sm tracking-wider">MY WORK</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Featured Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A selection of projects I've worked on, showcasing my skills in full-stack development
          </p>
        </div>

        <div className="grid gap-8">
          {projects
            .filter((p) => p.featured)
            .map((project) => (
              <div
                key={project.title}
                className="group relative bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300"
              >
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative aspect-video md:aspect-auto overflow-hidden">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/50" />
                  </div>
                  <div className="p-8 flex flex-col justify-center">
                    <span className="text-primary font-mono text-xs tracking-wider mb-2">FEATURED PROJECT</span>
                    <h3 className="text-2xl font-bold text-foreground mb-4">{project.title}</h3>
                    <p className="text-muted-foreground mb-6">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-4">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Github size={20} />
                      </a>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        <ExternalLink size={20} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {projects
            .filter((p) => !p.featured)
            .map((project) => (
              <div
                key={project.title}
                className="group bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">{project.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 bg-secondary text-secondary-foreground text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Github size={18} />
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink size={18} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild variant="outline" size="lg">
            <a
              href="https://github.com/Ian-git8520"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              View All Projects <ArrowRight size={18} />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
