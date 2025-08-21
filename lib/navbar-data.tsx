import { ModernNavbar } from "@/components/navbars/modern-navbar"
import { GlassNavbar } from "@/components/navbars/glass-navbar"
import { MinimalNavbar } from "@/components/navbars/minimal-navbar"

export const navbarComponents = [
  {
    id: "modern-navbar",
    name: "Modern Navbar",
    description: "A sleek, modern navbar with smooth hover animations and mobile-responsive design.",
    tags: ["Modern", "Responsive", "Animated"],
    component: ModernNavbar,
    code: `'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Menu, X, Search, User } from 'lucide-react'

export function ModernNavbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-background border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <span className="text-2xl font-bold text-primary">Brand</span>
            </div>
            <div className="hidden md:ml-10 md:flex md:space-x-8">
              {['Home', 'About', 'Services', 'Contact'].map((item) => (
                <motion.a
                  key={item}
                  href="#"
                  className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              <Search className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <User className="w-4 h-4" />
            </Button>
            <Button size="sm">Get Started</Button>
          </div>

          <div className="md:hidden flex items-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-background border-t"
        >
          <div className="px-2 pt-2 pb-3 space-y-1">
            {['Home', 'About', 'Services', 'Contact'].map((item) => (
              <a
                key={item}
                href="#"
                className="block px-3 py-2 text-base font-medium text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors"
              >
                {item}
              </a>
            ))}
            <div className="pt-4 pb-2 border-t">
              <Button className="w-full mb-2">Get Started</Button>
              <Button variant="outline" className="w-full bg-transparent">Sign In</Button>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  )
}`,
  },
  {
    id: "glass-navbar",
    name: "Glass Navbar",
    description: "A beautiful glassmorphism navbar with backdrop blur and subtle transparency effects.",
    tags: ["Glass", "Modern", "Blur"],
    component: GlassNavbar,
    code: `'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Menu, X, Bell, Settings } from 'lucide-react'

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
              {['Dashboard', 'Projects', 'Team', 'Analytics'].map((item) => (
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
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-full"
            >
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
            {['Dashboard', 'Projects', 'Team', 'Analytics'].map((item) => (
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
}`,
  },
  {
    id: "minimal-navbar",
    name: "Minimal Navbar",
    description: "A clean, minimal navbar focusing on typography and subtle interactions.",
    tags: ["Minimal", "Clean", "Typography"],
    component: MinimalNavbar,
    code: `'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'

export function MinimalNavbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <span className="text-xl font-light tracking-wide text-foreground">
              minimal
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-12">
            {['Work', 'About', 'Contact'].map((item, index) => (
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
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
          </div>

          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2"
            >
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
            {['Work', 'About', 'Contact'].map((item, index) => (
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
}`,
  },
]
