"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Menu, X, Bell, Settings } from "lucide-react"

export function GlassNavbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-4 left-4 right-4 z-50 bg-background/80 backdrop-blur-md border border-border/50 rounded-2xl shadow-lg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between h-14">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">G</span>
              </div>
            </div>
            <div className="hidden md:ml-8 md:flex md:space-x-6">
              {["Dashboard", "Projects", "Team", "Analytics"].map((item) => (
                <motion.a
                  key={item}
                  href="#"
                  className="text-foreground/80 hover:text-foreground px-3 py-2 text-sm font-medium transition-all duration-200"
                  whileHover={{ y: -1 }}
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-3">
            <Button variant="ghost" size="sm" className="rounded-full">
              <Bell className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="rounded-full">
              <Settings className="w-4 h-4" />
            </Button>
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground text-sm font-medium">JD</span>
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(!isOpen)} className="rounded-full">
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="md:hidden mt-2 mx-4 bg-background/90 backdrop-blur-md border border-border/50 rounded-xl p-4"
        >
          <div className="space-y-2">
            {["Dashboard", "Projects", "Team", "Analytics"].map((item) => (
              <a
                key={item}
                href="#"
                className="block px-3 py-2 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  )
}
