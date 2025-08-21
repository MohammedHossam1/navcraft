"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Menu, X, Github } from "lucide-react"

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto max-w-7xl flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">NC</span>
          </div>
          <span className="font-heading font-bold text-xl">NavCraft</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-foreground hover:text-primary transition-colors">
            Components
          </a>
          <a href="#" className="text-foreground hover:text-primary transition-colors">
            Templates
          </a>
          <a href="#" className="text-foreground hover:text-primary transition-colors">
            Documentation
          </a>
          <a href="#" className="text-foreground hover:text-primary transition-colors">
            Examples
          </a>
        </nav>

        {/* Search and Actions */}
        <div className="hidden md:flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input placeholder="Search components..." className="pl-10 w-64" />
          </div>
          <Button variant="ghost" size="sm">
            <Github className="w-4 h-4" />
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t bg-background"
        >
          <div className="container mx-auto px-4 py-4 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input placeholder="Search components..." className="pl-10 w-full" />
            </div>
            <nav className="flex flex-col space-y-2">
              <a href="#" className="text-foreground hover:text-primary transition-colors py-2">
                Components
              </a>
              <a href="#" className="text-foreground hover:text-primary transition-colors py-2">
                Templates
              </a>
              <a href="#" className="text-foreground hover:text-primary transition-colors py-2">
                Documentation
              </a>
              <a href="#" className="text-foreground hover:text-primary transition-colors py-2">
                Examples
              </a>
            </nav>
            <Button variant="outline" className="w-full bg-transparent">
              <Github className="w-4 h-4 mr-2" />
              View on GitHub
            </Button>
          </div>
        </motion.div>
      )}
    </header>
  )
}
