'use client'

import React from "react"

import { Mail, Linkedin, Github, Twitter } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    setSubmitted(true)
    setEmail('')
    setMessage('')
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-foreground/[0.02] smooth-transition">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
          Let's Connect
        </h2>
        <p className="text-lg text-foreground/60 mb-12 max-w-2xl">
          Have a project in mind or just want to chat? Feel free to reach out. I'm always interested in hearing about new opportunities.
        </p>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 bg-background border border-foreground/10 rounded-lg focus:outline-none focus:border-foreground/30 smooth-transition"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-background border border-foreground/10 rounded-lg focus:outline-none focus:border-foreground/30 smooth-transition resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-foreground text-background font-medium rounded-lg hover:opacity-80 smooth-transition"
              >
                Send Message
              </button>

              {submitted && (
                <p className="text-sm text-foreground/70 bg-foreground/5 border border-foreground/10 rounded-lg p-3">
                  Thanks for reaching out! I'll get back to you soon.
                </p>
              )}
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold mb-6">Get In Touch</h3>

              <div className="space-y-4">
                <a
                  href="mailto:sahandsoleimani@proton.me"
                  className="flex items-center gap-4 group p-3 rounded-lg hover:bg-foreground/5 smooth-transition"
                >
                  <Mail className="w-5 h-5 flex-shrink-0 text-foreground/60" />
                  <span className="text-foreground/70 group-hover:text-foreground smooth-transition">
                    sahandsoleimani@proton.me
                  </span>
                </a>

                <a
                  href="https://linkedin.com/in/arsenobetaine/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group p-3 rounded-lg hover:bg-foreground/5 smooth-transition"
                >
                  <Linkedin className="w-5 h-5 flex-shrink-0 text-foreground/60" />
                  <span className="text-foreground/70 group-hover:text-foreground smooth-transition">
                    LinkedIn Profile
                  </span>
                </a>

                <a
                  href="https://github.com/arsenobetaine/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group p-3 rounded-lg hover:bg-foreground/5 smooth-transition"
                >
                  <Github className="w-5 h-5 flex-shrink-0 text-foreground/60" />
                  <span className="text-foreground/70 group-hover:text-foreground smooth-transition">
                    GitHub Profile
                  </span>
                </a>

                <a
                  href="https://x.com/arsenobetaine/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group p-3 rounded-lg hover:bg-foreground/5 smooth-transition"
                >
                  <Twitter className="w-5 h-5 flex-shrink-0 text-foreground/60" />
                  <span className="text-foreground/70 group-hover:text-foreground smooth-transition">
                    Twitter Profile
                  </span>
                </a>
              </div>
            </div>

            <div className="border-t border-foreground/10 pt-8">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground/60 mb-4">
                Available for
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  'Collaborations'
                ].map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 text-xs font-medium bg-foreground/10 border border-foreground/20 rounded-full"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
