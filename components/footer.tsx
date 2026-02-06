export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-foreground/10 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col gap-4 md:gap-0 md:flex-row items-center justify-between">
          <p className="text-sm text-foreground/60">
            © {currentYear} All rights reserved.
          </p>

          <nav className="flex items-center gap-4 md:gap-6 text-sm">
            <a href="#" className="text-foreground/60 hover:text-foreground smooth-transition">
              Privacy
            </a>
            <a href="#" className="text-foreground/60 hover:text-foreground smooth-transition">
              Terms
            </a>
            <a href="#" className="text-foreground/60 hover:text-foreground smooth-transition">
              Sitemap
            </a>
          </nav>

          <p className="text-xs text-foreground/40">
            Built with Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
