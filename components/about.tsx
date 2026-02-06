export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-foreground/[0.02] smooth-transition">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-12">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-12">
          <div>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Final-year Mathematics and Physics student at Allameh Amini NODET High School (National Organization for Development of Exceptional Talents). Founder and lead instructor of the school’s Hack Club (30+ members). I build small, well-tested software projects (Godot, JavaScript, Python) focused on education and community impact. Interested in applied machine learning, human-centered educational technology and algorithmic problem solving.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-6">Skills & Technologies</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                'Python',
                'JavaScript',
                'GDScript (Godot)',
                'Linux',
                'Git/GitHub',
                'Web Design',
                'UI/UX',
                'Performance',
              ].map((skill) => (
                <div
                  key={skill}
                  className="px-4 py-2 bg-foreground/5 rounded-lg border border-foreground/10 text-sm font-medium"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-foreground/10 pt-12">
          <h3 className="text-2xl font-bold mb-8">Experience</h3>
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-3 h-3 bg-foreground rounded-full mt-1"></div>
                <div className="w-0.5 h-16 bg-foreground/20"></div>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-1">Godot game project — Hack Club</h4>
                <p className="text-foreground/60 text-sm mb-2">2025</p>
                <p className="text-foreground/70">
                  Developed a 2D game (200+ hours): designed gameplay systems, implemented code in GDScript, ran iterative user tests and produced a playable demo with documentation. This was part of a Hack Club project tied to the club I founded; I was invited to present the demo at an international student showcase in Shanghai (travel covered). Strengthened software design, project management and presentation skills.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-3 h-3 bg-foreground rounded-full mt-1"></div>
                <div className="w-0.5 h-16 bg-foreground/20"></div>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-1">Ambassador & competitor — ICSC</h4>
                <p className="text-foreground/60 text-sm mb-2">2025</p>
                <p className="text-foreground/70">
                  Served as a local ambassador for ICSC (International Computer Science Competition) 2025 in Tabriz: organized promotion, coordinated participant logistics and supported competitors. I also competed and advanced to the final round, finishing within the top 20%. Developed my problem-solving, mentoring, and event-organization skills.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-3 h-3 bg-foreground rounded-full mt-1"></div>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-1">Network & CCTV support — Elmosanat</h4>
                <p className="text-foreground/60 text-sm mb-2">2022 - 2024</p>
                <p className="text-foreground/70">
                  Provided network management and configured CCTV/NVR systems for clients. Worked on hardware setup, software configuration, troubleshooting and system optimization. Gained practical, hands-on experience with real-world IT systems and reliability considerations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
