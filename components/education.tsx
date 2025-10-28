"use client"

import { GraduationCap, Calendar } from "lucide-react"

const education = [
  {
    school: "Maharishi Markandeshwar (Deemed to be) University",
    degree: "Bachelor of Technology",
    field: "Computer Science and Engineering",
    period: "Aug 2022 – May 2026",
    location: "Ambala, Haryana",
  },
  {
    school: "Central High School, BSEB Board",
    degree: "Higher Secondary Education",
    field: "12th Grade - Science Stream",
    period: "Completed 2021",
    location: "Siwan, Bihar",
    score: "65.4%",
  },
]

export default function Education() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-2">Academic Background</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="gradient-text">Education</span>
          </h2>
        </div>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-8 border border-border hover:border-primary transition-colors"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <GraduationCap className="text-primary" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold">{edu.degree}</h3>
                  <p className="text-primary font-semibold">{edu.school}</p>
                </div>
              </div>

              <p className="text-lg text-muted-foreground mb-4">{edu.field}</p>

              <div className="flex flex-col sm:flex-row gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  {edu.period}
                </div>
                <div>📍 {edu.location}</div>
                {edu.score && <div>Score: {edu.score}</div>}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold mb-8">Certifications & Achievements</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Google Cloud Skill Boost Program by GDG MMDU",
              "Software Engineering Intern Certificate from HackerRank",
              "Cisco Introduction to Cybersecurity Certification",
              "Deloitte Data Analytics Job Simulation on Forage",
            ].map((cert, index) => (
              <div
                key={index}
                className="bg-card rounded-lg p-6 border border-border hover:border-primary transition-colors flex items-start gap-3"
              >
                <span className="text-primary text-xl mt-1">✓</span>
                <p className="text-muted-foreground">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
