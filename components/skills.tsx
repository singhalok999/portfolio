"use client"

const skillCategories = [
  {
    category: "Languages",
    skills: ["JavaScript", "Java", "Python", "HTML5", "CSS3", "SQL"],
  },
  {
    category: "Frontend",
    skills: ["React.js", "Tailwind CSS", "Bootstrap", "Responsive Design"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "MongoDB", "MySQL", "JWT"],
  },
  {
    category: "Tools & Platforms",
    skills: ["Git/GitHub", "VS Code", "Postman", "AWS", "Docker"],
  },
]

export default function Skills() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-40 left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-2">Expertise</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Technical <span className="gradient-text">Skills</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="glass-effect rounded-2xl p-8 hover-lift border border-primary/20">
              <h3 className="text-xl font-bold mb-6">{category.category}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 bg-primary/20 text-primary rounded-lg font-semibold text-sm hover:bg-primary hover:text-primary-foreground transition-all duration-300 border border-primary/30"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
