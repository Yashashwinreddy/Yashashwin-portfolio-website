"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { 
  Code2, 
  Database, 
  Brain, 
  Globe, 
  MessageSquare, 
  Lightbulb 
} from "lucide-react"

const skillCategories = [
  {
    title: "Programming",
    icon: Code2,
    color: "primary",
    skills: [
      { name: "Python", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "SQL", level: 80 },
    ],
  },
  {
    title: "Web Development",
    icon: Globe,
    color: "accent",
    skills: [
      { name: "HTML/CSS", level: 90 },
      { name: "React", level: 85 },
      { name: "Next.js", level: 75 },
    ],
  },
  {
    title: "AI/ML",
    icon: Brain,
    color: "primary",
    skills: [
      { name: "LLMs & Prompt Engineering", level: 85 },
      { name: "NLP", level: 80 },
      { name: "Knowledge Graphs", level: 75 },
    ],
  },
  {
    title: "Backend & Database",
    icon: Database,
    color: "accent",
    skills: [
      { name: "Flask", level: 80 },
      { name: "Firebase", level: 85 },
      { name: "REST APIs", level: 80 },
    ],
  },
  {
    title: "Communication",
    icon: MessageSquare,
    color: "primary",
    skills: [
      { name: "Verbal & Written", level: 90 },
      { name: "Active Listening", level: 85 },
      { name: "Team Collaboration", level: 90 },
    ],
  },
  {
    title: "Problem Solving",
    icon: Lightbulb,
    color: "accent",
    skills: [
      { name: "Analytical Thinking", level: 85 },
      { name: "Debugging", level: 85 },
      { name: "Solution Design", level: 80 },
    ],
  },
]

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">{name}</span>
        <span className="text-foreground font-medium">{level}%</span>
      </div>
      <div className="h-2 rounded-full bg-secondary overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay: delay, ease: "easeOut" }}
          className={`h-full rounded-full ${
            color === "primary" 
              ? "bg-gradient-to-r from-primary to-primary/70" 
              : "bg-gradient-to-r from-accent to-accent/70"
          }`}
        />
      </div>
    </div>
  )
}

export function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="px-4 py-2 rounded-full glass text-sm text-muted-foreground inline-block mb-4">
            What I bring to the table
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            My <span className="gradient-text">Skills</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => {
            const Icon = category.icon
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className={`glass rounded-2xl p-6 ${
                  categoryIndex === 0 ? "glow" : categoryIndex === 2 ? "glow-accent" : ""
                }`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    category.color === "primary" ? "bg-primary/10" : "bg-accent/10"
                  }`}>
                    <Icon className={`w-5 h-5 ${
                      category.color === "primary" ? "text-primary" : "text-accent"
                    }`} />
                  </div>
                  <h3 className="font-semibold text-foreground">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      color={category.color}
                      delay={categoryIndex * 0.1 + skillIndex * 0.1}
                    />
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
