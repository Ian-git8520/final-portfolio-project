"use client"

import { Download, Mail, Phone, MapPin, Github, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ResumePage() {
  const handlePrint = () => {
    window.print()
  }

  return (
    <>
      {/* Print button - hidden when printing */}
      <div className="print:hidden fixed top-4 right-4 z-50">
        <Button onClick={handlePrint} size="lg" className="shadow-lg">
          <Download className="mr-2 h-5 w-5" />
          Download PDF
        </Button>
      </div>

      {/* Back to portfolio - hidden when printing */}
      <div className="print:hidden fixed top-4 left-4 z-50">
        <Button asChild variant="outline" size="lg" className="shadow-lg bg-background">
          <a href="/">← Back to Portfolio</a>
        </Button>
      </div>

      {/* Resume Content */}
      <div className="min-h-screen bg-white text-gray-900 print:bg-white">
        <div className="max-w-[850px] mx-auto p-8 md:p-12 print:p-8">
          {/* Header */}
          <header className="text-center border-b-2 border-teal-500 pb-6 mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">Ian Njenga</h1>
            <p className="text-xl text-teal-600 font-medium mb-4">Full Stack Developer</p>

            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
              <a
                href="mailto:ianharding8520@gmail.com"
                className="flex items-center gap-1 hover:text-teal-600 transition-colors"
              >
                <Mail className="h-4 w-4" />
                ianharding8520@gmail.com
              </a>
              <a href="tel:+254700455058" className="flex items-center gap-1 hover:text-teal-600 transition-colors">
                <Phone className="h-4 w-4" />
                +254 700 455 058
              </a>
              <span className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                Nairobi, Kenya
              </span>
            </div>

            <div className="flex justify-center gap-4 mt-3 text-sm">
              <a
                href="https://github.com/Ian-git8520"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-gray-600 hover:text-teal-600 transition-colors"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/ian-njenga-65752235a/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-gray-600 hover:text-teal-600 transition-colors"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </header>

          {/* Professional Summary */}
          <section className="mb-8">
            <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-2 mb-4">
              Professional Summary
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Passionate and driven Full Stack Developer with a solid foundation in both frontend and backend
              technologies. I thrive on transforming complex problems into elegant, user-friendly solutions. With
              hands-on experience in Python, JavaScript, Flask, and React, I bring a balanced approach to building
              scalable web applications. A lifelong learner who genuinely believes that the best code is written with a
              cup of coffee in hand and curiosity in mind. I'm eager to contribute to innovative teams and projects that
              make a real impact.
            </p>
          </section>

          {/* Education */}
          <section className="mb-8">
            <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-2 mb-4">
              Education
            </h2>

            <div className="space-y-4">
              <div className="flex flex-col md:flex-row md:justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">Bachelor of Science in Computer Science</h3>
                  <p className="text-teal-600 font-medium">Strathmore University</p>
                  <p className="text-gray-600 text-sm mt-1">
                    Comprehensive study of software engineering principles, algorithms, data structures, database
                    management, and system design. Developed strong analytical and problem-solving skills through
                    hands-on projects and collaborative coursework.
                  </p>
                </div>
                <span className="text-gray-500 text-sm whitespace-nowrap mt-1 md:mt-0">2020 - 2024</span>
              </div>

              <div className="flex flex-col md:flex-row md:justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">Certificate in Software Engineering</h3>
                  <p className="text-teal-600 font-medium">Moringa School</p>
                  <p className="text-gray-600 text-sm mt-1">
                    Intensive, project-based program focused on full-stack web development. Gained practical experience
                    in modern frameworks, agile methodologies, and collaborative coding practices. Built real-world
                    applications from concept to deployment.
                  </p>
                </div>
                <span className="text-gray-500 text-sm whitespace-nowrap mt-1 md:mt-0">2024</span>
              </div>
            </div>
          </section>

          {/* Technical Skills */}
          <section className="mb-8">
            <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-2 mb-4">
              Technical Skills
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Languages</h3>
                <p className="text-gray-700">Python, JavaScript, TypeScript, HTML5, CSS3, SQL</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Frameworks & Libraries</h3>
                <p className="text-gray-700">Flask, React, Node.js, Express.js, Tailwind CSS</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Databases</h3>
                <p className="text-gray-700">PostgreSQL, SQLite, MongoDB</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Tools & Technologies</h3>
                <p className="text-gray-700">Git, GitHub, VS Code, Postman, Docker, REST APIs</p>
              </div>
            </div>
          </section>

          {/* Projects */}
          <section className="mb-8">
            <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-2 mb-4">
              Key Projects
            </h2>

            <div className="space-y-4">
              <div>
                <div className="flex flex-col md:flex-row md:justify-between">
                  <h3 className="font-semibold text-gray-900">Task Management Application</h3>
                  <span className="text-gray-500 text-sm">Flask, React, PostgreSQL</span>
                </div>
                <p className="text-gray-600 text-sm mt-1">
                  Developed a full-stack task management system with user authentication, real-time updates, and
                  intuitive drag-and-drop functionality. Implemented RESTful API design patterns and responsive UI
                  components for seamless cross-device experience.
                </p>
              </div>

              <div>
                <div className="flex flex-col md:flex-row md:justify-between">
                  <h3 className="font-semibold text-gray-900">E-Commerce Platform</h3>
                  <span className="text-gray-500 text-sm">Node.js, React, MongoDB</span>
                </div>
                <p className="text-gray-600 text-sm mt-1">
                  Built a scalable online marketplace featuring product catalog management, shopping cart functionality,
                  and secure payment integration. Focused on performance optimization and clean, maintainable code
                  architecture.
                </p>
              </div>

              <div>
                <div className="flex flex-col md:flex-row md:justify-between">
                  <h3 className="font-semibold text-gray-900">Personal Portfolio Website</h3>
                  <span className="text-gray-500 text-sm">Next.js, Tailwind CSS</span>
                </div>
                <p className="text-gray-600 text-sm mt-1">
                  Designed and developed a modern, responsive portfolio showcasing projects and skills. Implemented
                  smooth animations, dark theme, and accessibility features for an engaging user experience.
                </p>
              </div>
            </div>
          </section>

          {/* Soft Skills & Interests */}
          <section className="mb-8">
            <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-2 mb-4">
              What Drives Me
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Beyond the code, I'm someone who genuinely enjoys the process of learning and growing. I believe great
              software is built through collaboration, clear communication, and a willingness to embrace challenges.
              When I'm not debugging or building new features, you'll find me exploring new technologies, contributing
              to open-source projects, or yes—enjoying a good cup of coffee while brainstorming the next big idea. I'm
              excited about opportunities that push boundaries and allow me to grow alongside talented teams.
            </p>
          </section>

          {/* References */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wider border-b border-gray-300 pb-2 mb-4">
              References
            </h2>
            <p className="text-gray-600 italic">Available upon request</p>
          </section>
        </div>
      </div>
    </>
  )
}
