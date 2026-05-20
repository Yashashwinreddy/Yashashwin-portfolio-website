"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { User, GraduationCap, Target, Sparkles } from "lucide-react"

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <span className="px-4 py-2 rounded-full glass text-sm text-muted-foreground inline-block mb-4">
              Get to know me
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
              About <span className="gradient-text">Me</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-muted-foreground text-lg leading-relaxed">
                I&apos;m a <span className="text-foreground font-medium">B.Tech Computer Science (AIML)</span> student 
                at Kakatiya Institute of Technology and Science, Warangal, with a strong foundation in 
                Artificial Intelligence and Web Development.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                My passion lies in building AI-driven applications that solve real-world problems. 
                I leverage modern technologies like <span className="text-primary">LLMs</span>, <span className="text-accent">Knowledge Graphs</span>, 
                and <span className="text-primary">NLP</span> to create intelligent systems that make a difference.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Beyond coding, I&apos;m actively involved in organizing technical events and conducting workshops, 
                helping others learn and grow in the tech community.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
              <div className="glass rounded-2xl p-6 glow">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2 text-foreground">Personal</h3>
                <p className="text-sm text-muted-foreground">
                  Based in Warangal, Telangana. Fluent in English, Telugu, and Hindi.
                </p>
              </div>

              <div className="glass rounded-2xl p-6">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <GraduationCap className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold mb-2 text-foreground">Education</h3>
                <p className="text-sm text-muted-foreground">
                  B.Tech CSE (AIML) 2022-2026
                </p>
              </div>

              <div className="glass rounded-2xl p-6">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold mb-2 text-foreground">Focus Areas</h3>
                <p className="text-sm text-muted-foreground">
                  AI/ML, NLP, Web Development, LLMs
                </p>
              </div>

              <div className="glass rounded-2xl p-6 glow-accent">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2 text-foreground">Goal</h3>
                <p className="text-sm text-muted-foreground">
                  Build impactful AI solutions for real-world problems
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
