import { NextResponse } from "next/server"

export async function GET() {
  // Generate a professional CV as HTML that will be converted to PDF
  const cvContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Ian Njenga - CV</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #1a1a1a; max-width: 800px; margin: 0 auto; padding: 40px; }
        .header { text-align: center; border-bottom: 3px solid #14b8a6; padding-bottom: 20px; margin-bottom: 30px; }
        .header h1 { font-size: 32px; color: #0f172a; margin-bottom: 5px; }
        .header h2 { font-size: 18px; color: #14b8a6; font-weight: 500; }
        .contact { display: flex; justify-content: center; gap: 20px; margin-top: 15px; font-size: 14px; color: #64748b; flex-wrap: wrap; }
        .section { margin-bottom: 25px; }
        .section h3 { font-size: 16px; color: #0f172a; text-transform: uppercase; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px; margin-bottom: 15px; letter-spacing: 1px; }
        .section p { color: #475569; }
        .skills-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
        .skill-category { background: #f8fafc; padding: 15px; border-radius: 8px; }
        .skill-category h4 { color: #14b8a6; font-size: 14px; margin-bottom: 8px; }
        .skill-category ul { list-style: none; font-size: 13px; color: #64748b; }
        .skill-category li { padding: 2px 0; }
        .experience-item { margin-bottom: 15px; }
        .experience-item h4 { color: #0f172a; font-size: 15px; }
        .experience-item .date { color: #14b8a6; font-size: 13px; }
        .experience-item p { font-size: 14px; color: #64748b; margin-top: 5px; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Ian Njenga</h1>
        <h2>Full Stack Developer</h2>
        <div class="contact">
          <span>ianharding8520@gmail.com</span>
          <span>|</span>
          <span>github.com/Ian-git8520</span>
          <span>|</span>
          <span>linkedin.com/in/ian-njenga-65752235a</span>
        </div>
      </div>

      <div class="section">
        <h3>Professional Summary</h3>
        <p>Passionate Full Stack Developer focused on building innovative solutions and learning new technologies. Experienced in both frontend and backend development, creating seamless user experiences and robust systems. Currently expanding expertise in advanced Flask and React development.</p>
      </div>

      <div class="section">
        <h3>Technical Skills</h3>
        <div class="skills-grid">
          <div class="skill-category">
            <h4>Languages</h4>
            <ul>
              <li>Python</li>
              <li>JavaScript</li>
              <li>TypeScript</li>
              <li>HTML5</li>
              <li>CSS3</li>
            </ul>
          </div>
          <div class="skill-category">
            <h4>Frameworks</h4>
            <ul>
              <li>Flask</li>
              <li>React</li>
              <li>Node.js</li>
              <li>Next.js</li>
            </ul>
          </div>
          <div class="skill-category">
            <h4>Tools & Databases</h4>
            <ul>
              <li>Git & GitHub</li>
              <li>PostgreSQL</li>
              <li>SQLite</li>
              <li>VS Code</li>
              <li>Postman</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="section">
        <h3>Areas of Expertise</h3>
        <ul style="list-style: none; display: grid; grid-template-columns: repeat(2, 1fr); gap: 5px; font-size: 14px; color: #475569;">
          <li>• Full Stack Web Development</li>
          <li>• RESTful API Design</li>
          <li>• Database Design & Management</li>
          <li>• Responsive UI Development</li>
          <li>• Version Control (Git)</li>
          <li>• Agile Development</li>
        </ul>
      </div>

      <div class="section">
        <h3>Currently Learning</h3>
        <p>Advanced Flask development patterns, React hooks and state management, and modern web development best practices.</p>
      </div>

      <div class="section">
        <h3>Connect With Me</h3>
        <p style="font-size: 14px;">
          <strong>GitHub:</strong> github.com/Ian-git8520 | 
          <strong>LinkedIn:</strong> linkedin.com/in/ian-njenga-65752235a | 
          <strong>Twitter:</strong> x.com/Iyai_Ian
        </p>
      </div>
    </body>
    </html>
  `

  return new NextResponse(cvContent, {
    headers: {
      "Content-Type": "text/html",
    },
  })
}
