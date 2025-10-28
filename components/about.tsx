"use client"

export default function About() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-2">About Me</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Crafting Digital <span className="gradient-text">Experiences</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-card rounded-xl p-8 border border-border hover:border-primary transition-colors">
            <div className="text-4xl font-bold gradient-text mb-2">2+</div>
            <p className="text-muted-foreground">Years of Experience</p>
          </div>
          <div className="bg-card rounded-xl p-8 border border-border hover:border-primary transition-colors">
            <div className="text-4xl font-bold gradient-text mb-2">5+</div>
            <p className="text-muted-foreground">Projects Completed</p>
          </div>
          <div className="bg-card rounded-xl p-8 border border-border hover:border-primary transition-colors">
            <div className="text-4xl font-bold gradient-text mb-2">15+</div>
            <p className="text-muted-foreground">Technologies Mastered</p>
          </div>
        </div>

        <div className="bg-card rounded-xl p-8 border border-border">
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            I'm a passionate full-stack developer with a strong foundation in modern web technologies. Currently
            pursuing my Bachelor's in Computer Science and Engineering at Maharishi Markandeshwar University, I've
            gained practical experience through internships at leading tech companies.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            My expertise spans across frontend development with React.js, backend development with Node.js and Express,
            and database management with MongoDB and MySQL. I'm particularly interested in building scalable
            applications that solve real-world problems and deliver exceptional user experiences.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            When I'm not coding, I enjoy exploring new technologies, contributing to open-source projects, and
            continuously learning to stay updated with the latest industry trends.
          </p>
        </div>
      </div>
    </section>
  )
}
