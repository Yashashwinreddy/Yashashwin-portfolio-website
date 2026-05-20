"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { ExternalLink, Github, Brain, FileText } from "lucide-react"

const projects = [
  {
    title: "AI Healthcare Recommendation System",
    description: "Developed an AI healthcare system using LLMs and Knowledge Graphs for intelligent medical recommendations. Applied advanced prompt engineering techniques for extracting meaningful insights from user input.",
    tech: ["Python", "LLMs", "NLP", "Flask", "Knowledge Graphs"],
    image: null,
    github: "#",
    live: "#",
    featured: true,
    icon: Brain,
    date: "Feb 2026",
  },
  {
    title: "Resume Revamp (AI Resume Builder)",
    description: "AI-driven resume tool with smart suggestions and keyword optimization. Features intelligent content recommendations, ATS compatibility analysis, and seamless Firebase backend integration.",
    tech: ["React", "Firebase", "Clerk", "Gemini API"],
    image: null,
    github: "#",
    live: "#",
    featured: true,
    icon: FileText,
    date: "Mar 2025",
  },
]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const Icon = project.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="group"
    >
      <div className={`glass rounded-2xl overflow-hidden transition-all duration-300 hover:border-primary/30 ${
        index === 0 ? "glow" : "glow-accent"
      }`}>
        {/* Project Header with Icon */}
        <div className="relative h-48 bg-gradient-to-br from-secondary to-background flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="relative z-10 w-20 h-20 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center"
          >
            <Icon className="w-10 h-10 text-primary" />
          </motion.div>
          
          {/* Decorative elements */}
          <div className="absolute top-4 right-4 px-3 py-1 rounded-full glass text-xs text-muted-foreground">
            {project.date}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            {project.featured && (
              <span className="px-2 py-1 rounded-md bg-primary/10 text-primary text-xs font-medium shrink-0">
                Featured
              </span>
            )}
          </div>

          <p className="text-muted-foreground text-sm leading-relaxed mb-6">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full bg-secondary text-xs text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex gap-4">
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              whileHover={{ x: 2 }}
            >
              <Github size={16} />
              Code
            </motion.a>
            <motion.a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
              whileHover={{ x: 2 }}
            >
              <ExternalLink size={16} />
              Live Demo
            </motion.a>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="px-4 py-2 rounded-full glass text-sm text-muted-foreground inline-block mb-4">
            Recent work
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Here are some of the projects I&apos;ve worked on, showcasing my skills in AI/ML and web development.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
