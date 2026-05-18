

export default function CyberpunkDashboard() {
  const skills = [
    "Flutter",
    "Dart",
    "Firebase",
    "React",
    "JavaScript",
    "Python",
    "HTML",
    "CSS",
  ];

  const projects = [
    {
      title: "Task Manager Flutter",
      desc: "Modern task management app built using Flutter and Firebase.",
    },
    {
      title: "Meditation App",
      desc: "Meditation session app with relaxing UI and journaling features.",
    },
    {
      title: "Flutter Ecommerce",
      desc: "Ecommerce app with scalable architecture and REST API integration.",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#ff00ff22,transparent_25%),radial-gradient(circle_at_bottom_left,#00ffff22,transparent_25%)]"></div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#00ffff22_1px,transparent_1px),linear-gradient(to_bottom,#00ffff22_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="relative z-10 flex flex-col lg:flex-row gap-8 p-6 lg:p-10">
        {/* LEFT PANEL */}
        <div className="w-full lg:w-[340px] backdrop-blur-xl border border-cyan-500/30 rounded-3xl p-6 bg-white/5 shadow-[0_0_40px_rgba(0,255,255,0.15)]">
          <div className="flex flex-col items-center">
            <div className="relative">
              <img
                src={"https://avatars.githubusercontent.com/u/9919?s=200&v=4"}
                alt="profile"
                className="w-44 h-44 rounded-full border-4 border-cyan-400 object-cover shadow-[0_0_30px_#00ffff]"
              />

              <div className="absolute bottom-2 right-2 w-6 h-6 rounded-full bg-green-400 border-2 border-black animate-pulse"></div>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-widest text-cyan-300 text-center">
              ABHI THAKUR
            </h1>

            <p className="text-pink-400 mt-2 tracking-wider text-center">
              FLUTTER & WEB DEVELOPER
            </p>

            <div className="mt-6 flex gap-3">
              <a
                href="https://github.com/thakur698"
                target="_blank"
                className="px-5 py-2 rounded-xl bg-cyan-500/20 border border-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300 shadow-[0_0_20px_#00ffff]"
              >
                GitHub
              </a>

              <a
                href="mailto:yourmail@gmail.com"
                className="px-5 py-2 rounded-xl bg-pink-500/20 border border-pink-400 hover:bg-pink-400 hover:text-black transition-all duration-300 shadow-[0_0_20px_#ff00ff]"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="bg-black/40 border border-cyan-400/30 rounded-2xl p-4 text-center">
              <h2 className="text-3xl font-bold text-cyan-300">10+</h2>
              <p className="text-gray-400">Projects</p>
            </div>

            <div className="bg-black/40 border border-pink-400/30 rounded-2xl p-4 text-center">
              <h2 className="text-3xl font-bold text-pink-300">3+</h2>
              <p className="text-gray-400">Followers</p>
            </div>
          </div>

          {/* Skills */}
          <div className="mt-8">
            <h2 className="text-xl font-bold text-cyan-300 mb-4 tracking-wider">
              TECH STACK
            </h2>

            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-200 hover:scale-105 transition-all duration-300"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex-1 space-y-8">
          {/* HERO */}
          <div className="backdrop-blur-xl border border-pink-500/30 rounded-3xl p-8 bg-white/5 shadow-[0_0_40px_rgba(255,0,255,0.15)]">
            <h1 className="text-5xl lg:text-7xl font-black leading-tight">
              CYBERPUNK
              <span className="block text-cyan-300">DEVELOPER</span>
            </h1>

            <p className="mt-6 text-gray-300 max-w-3xl text-lg leading-relaxed">
              I build futuristic Flutter apps, web dashboards, games, and
              modern UI experiences with cyberpunk aesthetics and smooth
              animations.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="https://github.com/thakur698"
                target="_blank"
                className="px-6 py-3 rounded-2xl bg-cyan-400 text-black font-bold shadow-[0_0_30px_#00ffff] hover:scale-105 transition-all duration-300"
              >
                View GitHub
              </a>

              <button className="px-6 py-3 rounded-2xl border border-pink-400 text-pink-300 hover:bg-pink-400 hover:text-black transition-all duration-300 shadow-[0_0_20px_#ff00ff]">
                Hire Me
              </button>
            </div>
          </div>

          {/* GITHUB STATS */}
          <div className="space-y-6">
            <img
              src="https://github-readme-stats.vercel.app/api?username=thakur698&show_icons=true&theme=tokyonight"
              className="w-full rounded-3xl"
            />

            <img
              src="https://github-readme-streak-stats.herokuapp.com/?user=thakur698&theme=tokyonight"
              className="w-full rounded-3xl"
            />
          </div>

          {/* PROJECTS */}
          <div>
            <h2 className="text-3xl font-bold text-cyan-300 mb-6 tracking-widest">
              FEATURED PROJECTS
            </h2>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-3xl border border-cyan-400/20 bg-white/5 backdrop-blur-xl p-6 hover:-translate-y-2 transition-all duration-500 shadow-[0_0_30px_rgba(0,255,255,0.1)]"
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-br from-cyan-500/10 to-pink-500/10"></div>

                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-pink-500 mb-5"></div>

                    <h3 className="text-2xl font-bold text-white">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-gray-400 leading-relaxed">
                      {project.desc}
                    </p>

                    <button className="mt-6 text-cyan-300 hover:text-pink-300 transition-all duration-300">
                      Explore →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ACTIVITY PANEL */}
          <div className="backdrop-blur-xl border border-cyan-400/20 rounded-3xl p-8 bg-white/5 shadow-[0_0_40px_rgba(0,255,255,0.08)]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold text-cyan-300 tracking-widest">
                ACTIVITY
              </h2>

              <div className="px-4 py-2 rounded-full border border-green-400 text-green-300 animate-pulse">
                ONLINE
              </div>
            </div>

            <div className="grid grid-cols-12 gap-2">
              {Array.from({ length: 96 }).map((_, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-sm ${
                    i % 7 === 0
                      ? "bg-pink-500 shadow-[0_0_10px_#ff00ff]"
                      : i % 3 === 0
                      ? "bg-cyan-400 shadow-[0_0_10px_#00ffff]"
                      : "bg-gray-800"
                  }`}
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}