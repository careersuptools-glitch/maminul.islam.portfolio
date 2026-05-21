const achievements = [
  {
    icon: '🏆',
    title: 'Best Officer Award',
    detail: 'Recognized with Best Officer Award from Babylon Group for outstanding performance.',
    highlight: 'Babylon Group',
  },
  {
    icon: '📊',
    title: '98% Audit Success Rate',
    detail: 'Achieved an exceptional 98% Audit Success Rate and 90% Visit Compliance at AJ Group.',
    highlight: 'AJ Group',
  },
  {
    icon: '🌍',
    title: 'Global Buyer Management',
    detail: 'Successfully managed compliance and audits for world-class buyers including Inditex, Walmart, LPP, GEMO, and H&M.',
    highlight: 'Inditex • Walmart • H&M',
  },
  {
    icon: '🔬',
    title: 'OCS & GOTS Pioneer',
    detail: 'Successfully introduced the first OCS & GOTS Audits at Noman Group — a landmark achievement in sustainable certification.',
    highlight: 'Noman Group',
  },
  {
    icon: '✅',
    title: 'Multi-Standard Compliance',
    detail: 'Successfully completed all audit and compliance visits from AJI & AB Group across multiple international standards.',
    highlight: 'AJI & AB Group',
  },
  {
    icon: '🚀',
    title: '19+ Years of Excellence',
    detail: 'Built a 19+ year career growing from Senior Officer to Group General Manager across six major industry groups.',
    highlight: '6 Major Groups',
  },
]

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 bg-[#0a0f1e]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-2">Milestones</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white">Key Achievements</h2>
          <div className="mt-4 mx-auto w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((a, i) => (
            <div key={i}
              className="bg-[#0d1428] border border-slate-700/40 rounded-2xl p-7 hover:border-blue-500/40 transition-all duration-300 group hover:-translate-y-1">
              <div className="text-4xl mb-5">{a.icon}</div>
              <h3 className="text-white font-bold text-base mb-2 group-hover:text-blue-300 transition-colors">{a.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">{a.detail}</p>
              <span className="inline-block px-3 py-1 bg-blue-600/10 border border-blue-500/20 text-blue-400 text-xs font-semibold rounded-full">
                {a.highlight}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
