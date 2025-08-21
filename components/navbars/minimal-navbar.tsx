"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function MinimalNavbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <span className="text-xl font-light tracking-wide text-foreground">minimal</span>
          </div>

          <div className="hidden md:flex items-center space-x-12">
            {["Work", "About", "Contact"].map((item, index) => (
              <motion.a
                key={item}
                href="#"
                className="text-foreground/70 hover:text-foreground text-sm font-light tracking-wide transition-colors duration-300 relative"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {item}
                <motion.div
                  className="absolute -bottom-1 left-0 w-0 h-px bg-foreground"
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
          </div>

          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="md:hidden bg-background border-t border-border/20"
        >
          <div className="px-4 py-8 space-y-6">
            {["Work", "About", "Contact"].map((item, index) => (
              <motion.a
                key={item}
                href="#"
                className="block text-foreground/70 hover:text-foreground text-lg font-light tracking-wide transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {item}
              </motion.a>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  )
}
