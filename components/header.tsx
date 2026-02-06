'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Sun, Moon, Monitor, Menu, X } from 'lucide-react'

export default function Header() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const isAuto = theme === 'system'
  const isDark = theme === 'dark'
  const isLight = theme === 'light'

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <header className="sticky top-0 z-50 backdrop-blur-sm bg-background/80 border-b border-foreground/10 smooth-transition">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
        {/* Three-column layout: logo (left), nav (center), theme (right) */}
        <div className="flex-1 flex items-center">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-2xl font-bold tracking-tight hover:opacity-70 smooth-transition"
          >
            Sahand Soleimani
          </button>
        </div>

        {/* Center Navigation - Desktop */}
        <nav className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium hover:opacity-60 smooth-transition whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right side: Mobile menu trigger + Theme Toggle */}
        <div className="flex-1 flex items-center justify-end gap-4">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:opacity-60 smooth-transition"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>

          {/* Theme Toggle */}
          <div className="flex items-center gap-1 bg-foreground/5 rounded-lg p-1">
            <button
              onClick={() => setTheme('light')}
              className={`p-2 rounded smooth-transition ${isLight
                  ? 'bg-foreground text-background'
                  : 'hover:bg-foreground/10'
                }`}
              title="Light mode"
              aria-label="Switch to light mode"
            >
              <Sun className="w-4 h-4" />
            </button>
            <button
              onClick={() => setTheme('system')}
              className={`p-2 rounded smooth-transition ${isAuto
                  ? 'bg-foreground text-background'
                  : 'hover:bg-foreground/10'
                }`}
              title="Auto mode"
              aria-label="Switch to auto mode"
            >
              <Monitor className="w-4 h-4" />
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={`p-2 rounded smooth-transition ${isDark
                  ? 'bg-foreground text-background'
                  : 'hover:bg-foreground/10'
                }`}
              title="Dark mode"
              aria-label="Switch to dark mode"
            >
              <Moon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-foreground/10 bg-background/95 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium hover:opacity-60 smooth-transition py-2"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
