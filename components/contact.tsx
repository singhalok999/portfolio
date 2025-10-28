"use client"

import { Mail, Phone, Linkedin, Github, MapPin } from "lucide-react"

export default function Contact() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-2">Get In Touch</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <a
            href="mailto:aloksingh0565@gmail.com"
            className="bg-card rounded-xl p-8 border border-border hover:border-primary transition-all hover:shadow-lg group"
          >
            <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <Mail size={24} className="text-primary group-hover:text-primary-foreground" />
            </div>
            <h3 className="text-xl font-bold mb-2">Email</h3>
            <p className="text-muted-foreground">aloksingh0565@gmail.com</p>
          </a>

          <a
            href="tel:+919931850565"
            className="bg-card rounded-xl p-8 border border-border hover:border-primary transition-all hover:shadow-lg group"
          >
            <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <Phone size={24} className="text-primary group-hover:text-primary-foreground" />
            </div>
            <h3 className="text-xl font-bold mb-2">Phone</h3>
            <p className="text-muted-foreground">+91 99318 50565</p>
          </a>

          <a
            href="https://linkedin.com/in/alokraj0565"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-card rounded-xl p-8 border border-border hover:border-primary transition-all hover:shadow-lg group"
          >
            <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <Linkedin size={24} className="text-primary group-hover:text-primary-foreground" />
            </div>
            <h3 className="text-xl font-bold mb-2">LinkedIn</h3>
            <p className="text-muted-foreground">linkedin.com/in/alokraj0565</p>
          </a>

          <a
            href="https://github.com/alokraj0565"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-card rounded-xl p-8 border border-border hover:border-primary transition-all hover:shadow-lg group"
          >
            <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <Github size={24} className="text-primary group-hover:text-primary-foreground" />
            </div>
            <h3 className="text-xl font-bold mb-2">GitHub</h3>
            <p className="text-muted-foreground">github.com/alokraj0565</p>
          </a>
        </div>

        <div className="bg-card rounded-xl p-8 border border-border">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <MapPin className="text-primary" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Location</h3>
              <p className="text-muted-foreground">Ambala, Haryana, India</p>
              <p className="text-sm text-muted-foreground mt-2">
                Open to remote opportunities and relocation for the right opportunity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
