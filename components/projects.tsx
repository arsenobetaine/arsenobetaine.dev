import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    title: 'The Siderooms',
    description:
      "An exploration game where you navigate rooms, find rubies to unlock each level's portal, and avoid anomalies to escape back to the Frontrooms.",
    tags: ['GDScript'],
    link: 'https://the-siderooms.arsenobetaine.dev/',
  },
  {
    title: 'Arsenic Discord Bot',
    description:
      'Made for the management of servers and providing a fun experience users through managing all fun aspects of the server such as leveling and moderation.',
    tags: ['JavaScript', 'discord.js'],
    link: 'https://top.gg/discord/servers/719619545969991680/',
  },
  {
    title: 'TabMinder',
    description:
      'An extension for you to add reminders on why you have a specific page open.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    link: 'https://github.com/hackclub/browserbuddy/tree/main/submissions/tabminder/',
  }
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
          Featured Projects
        </h2>
        <p className="text-lg text-foreground/60 mb-12 max-w-2xl">
          Here are some of my recent projects. Each represents a unique challenge and a solution I'm proud of.
        </p>

        <div className="grid gap-6 md:gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group border border-foreground/10 rounded-lg p-6 md:p-8 hover:border-foreground/30 smooth-transition hover:bg-foreground/[0.02]"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <h3 className="text-2xl font-bold group-hover:opacity-80 smooth-transition">
                  {project.title}
                </h3>
                <a
                  href={project.link}
                  className="text-foreground/40 group-hover:text-foreground group-hover:translate-x-1 group-hover:-translate-y-1 smooth-transition flex-shrink-0"
                >
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </div>

              <p className="text-foreground/70 mb-6 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium bg-foreground/5 border border-foreground/10 rounded-full text-foreground/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
