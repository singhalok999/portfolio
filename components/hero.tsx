"use client"

import { ArrowRight, Github, Linkedin, Mail, Phone } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 right-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-primary font-semibold text-sm tracking-widest uppercase">Welcome to my portfolio</p>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight text-balance">
                Alok <span className="gradient-text">Raj</span>
              </h1>
              <p className="text-2xl text-muted-foreground font-medium">Full Stack Developer</p>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              Passionate full-stack developer crafting exceptional digital experiences with modern technologies.
              Currently building scalable applications that serve thousands of users worldwide.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:-translate-y-1"
              >
                Let's Connect <ArrowRight size={20} />
              </Link>
              <a
                href="/resume.pdf"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-primary/50 rounded-xl font-semibold hover:bg-primary/10 transition-all duration-300"
              >
                Download CV
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              <a
                href="https://github.com/alokraj0565"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-muted/50 hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/50"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com/in/alokraj0565"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-muted/50 hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/50"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:aloksingh0565@gmail.com"
                className="p-3 rounded-lg bg-muted/50 hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/50"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
              <a
                href="tel:+919931850565"
                className="p-3 rounded-lg bg-muted/50 hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/50"
                aria-label="Phone"
              >
                <Phone size={20} />
              </a>
            </div>
          </div>

          {/* Right Side - Profile Card */}
          <div className="hidden md:flex justify-center">
            <div className="relative float-animation">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-3xl blur-3xl opacity-30"></div>
              <div className="relative glass-effect rounded-3xl p-8 shadow-2xl">
                <div className="bg-gradient-to-br from-primary/30 to-accent/30 rounded-2xl p-4 mb-6 h-80 flex items-center justify-center overflow-hidden border border-primary/20">
                  <Image
                    src="/profile.jpg"
                    alt="Alok Raj"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
                <div className="space-y-4 text-sm">
                  <p className="text-muted-foreground">
                    <span className="font-semibold text-foreground">Location:</span> Ambala, Haryana
                  </p>
                  <p className="text-muted-foreground">
                    <span className="font-semibold text-foreground">Experience:</span> Fresher
                  </p>
                  <p className="text-muted-foreground">
                    <span className="font-semibold text-foreground">Status:</span>{" "}
                    <span className="text-primary font-semibold">Available for opportunities</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
