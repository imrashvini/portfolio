import { motion } from "framer-motion";
import { projects } from "../data";

function Projects() {
  return (
    <section className="relative px-6 md:px-20 py-24">

      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-950 via-indigo-950/40 to-slate-950"></div>
      <div className="absolute inset-0 -z-10 opacity-20 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.4),transparent_60%)]"></div>

      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
        Projects
      </h2>

      {/* Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

        {projects.map((p, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10 }}
            className="group relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 shadow-xl overflow-hidden"
          >

            {/* Glow Hover Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition"></div>

            {/* Content */}
            <div className="relative z-10">

              <h3 className="text-xl font-semibold mb-2 text-white">
                {p.title}
              </h3>

              <p className="text-gray-400 mb-4">
                {p.desc}
              </p>

              {/* Tech Tags (optional if added in data.js) */}
              <div className="flex flex-wrap gap-2 mb-4">
                {p.tech?.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-indigo-500/20 text-indigo-300 px-2 py-1 rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Button (optional if link exists) */}
              {p.link && (
                <a
                  href={p.link}
                  className="inline-block mt-2 text-sm text-indigo-400 hover:text-cyan-400 transition"
                >
                  View Project →
                </a>
              )}

            </div>

          </motion.div>
        ))}

      </div>
    </section>
  );
}

export default Projects;