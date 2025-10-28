"use client"

import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "Full-featured e-commerce platform with secure payments, JWT authentication, and admin dashboard for inventory management.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Stripe API", "JWT"],
    period: "Dec 2024 – Feb 2025",
    highlights: [
      "Served 500+ concurrent users with 99.5% uptime",
      "Implemented secure Stripe API payments and JWT authentication",
      "Built admin dashboard processing 2000+ daily transactions",
    ],
  },
  {
    title: "Learning Management System (LMS)",
    description:
      "Comprehensive LMS handling 1000+ student records with role-based authentication and real-time features.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io"],
    period: "Nov 2024 – Jan 2025",
    highlights: [
      "Architected system for 1000+ student records",
      "Implemented role-based authentication for students, teachers, and admins",
      "Real-time announcements using Socket.io",
    ],
  },
]

export default function Projects() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-2">Portfolio</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="glass-effect rounded-2xl p-8 hover-lift border border-primary/20">
              <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
              <p className="text-sm text-primary font-semibold mb-4">{project.period}</p>
              <p className="text-muted-foreground mb-6">{project.description}</p>

              <div className="mb-6">
                <p className="text-sm font-semibold text-foreground mb-3">Highlights:</p>
                <ul className="space-y-2">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex gap-2">
                      <span className="text-primary">✓</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-primary/20 text-primary text-xs font-semibold rounded-full border border-primary/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <button className="flex items-center gap-2 text-primary hover:text-accent transition-colors font-semibold text-sm">
                  <Github size={18} /> Code
                </button>
                <button className="flex items-center gap-2 text-primary hover:text-accent transition-colors font-semibold text-sm">
                  <ExternalLink size={18} /> Live Demo
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
