"use client"

import { Briefcase, Calendar } from "lucide-react"

const experiences = [
  {
    company: "PearlThoughts",
    position: "Frontend Development Intern",
    period: "Jul 2025 – Aug 2025",
    location: "Remote",
    description: [
      "Worked on frontend tasks using HTML, CSS, JavaScript, and React",
      "Applied responsive design principles to build user-friendly interfaces",
      "Collaborated with mentors using Git/GitHub for version control and code management",
      "Optimized performance and ensured cross-browser compatibility for projects",
      "Demonstrated strong analytical and problem-solving abilities while contributing to team projects",
    ],
  },
]

export default function Experience() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-2">Professional Journey</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-8 border border-border hover:border-primary transition-colors"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Briefcase className="text-primary" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold">{exp.position}</h3>
                  <p className="text-primary font-semibold">{exp.company}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  {exp.period}
                </div>
                <div>📍 {exp.location}</div>
              </div>

              <ul className="space-y-2">
                {exp.description.map((item, i) => (
                  <li key={i} className="text-muted-foreground flex gap-3">
                    <span className="text-primary mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
