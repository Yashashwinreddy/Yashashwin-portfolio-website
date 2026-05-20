"use client"

import { motion } from "framer-motion"
import { Heart, ArrowUp } from "lucide-react"
import { useState, useEffect } from "react"

export function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="py-8 relative">
      <div className="max-w-6xl mx-auto px-4">
        <div className="glass rounded-2xl p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <p className="text-muted-foreground text-sm">
                &copy; {new Date().getFullYear()} Yashashwin Reddy. All rights reserved.
              </p>
              <p className="text-muted-foreground text-sm flex items-center justify-center md:justify-start gap-1 mt-1">
                Made with <Heart className="w-4 h-4 text-red-500" /> using Next.js & Tailwind CSS
              </p>
            </div>

            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="#about" className="hover:text-foreground transition-colors">About</a>
              <a href="#projects" className="hover:text-foreground transition-colors">Projects</a>
              <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: showScrollTop ? 1 : 0, y: showScrollTop ? 0 : 20 }}
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full glass border border-primary/30 flex items-center justify-center text-primary hover:bg-primary/10 transition-colors z-50"
        style={{ pointerEvents: showScrollTop ? "auto" : "none" }}
      >
        <ArrowUp size={20} />
      </motion.button>
    </footer>
  )
}
