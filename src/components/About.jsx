export default function About() {
  const expertise = [
    { icon: '⚙️', title: 'Operations Management', desc: 'Lead factory operations ensuring efficiency, discipline, and alignment with business targets.' },
    { icon: '✅', title: 'Compliance & Audit', desc: 'Expert in BSCI, WRAP, Sedex, SLCP, GOTS, ISO (QMS/EMS), OCS, GRS, Oeko-Tex and more.' },
    { icon: '👥', title: 'HR & Industrial Relations', desc: 'Oversee recruitment, performance management, employee relations and labor law compliance.' },
    { icon: '🌱', title: 'Sustainability', desc: 'Drive sustainable practices, environmental standards and ESG-aligned operations.' },
    { icon: '⚖️', title: 'Legal & Regulatory', desc: 'Liaison with Labor Court, CMM Court, High Court, BGMEA, RSC, DIFE and government bodies.' },
    { icon: '📊', title: 'Lean & Productivity', desc: 'Implement lean practices to improve productivity and drive continuous process improvement.' },
  ]

  return (
    <section id="about" className="py-24 bg-[#080d1c]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-2">About Me</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white">Professional Overview</h2>
          <div className="mt-4 mx-auto w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Driving Excellence in Garment Operations</h3>
            <p className="text-slate-400 leading-relaxed mb-4">
              A seasoned operations and compliance leader with over <strong className="text-white">19 years</strong> of progressive experience in Bangladesh's garment manufacturing sector. Currently serving as <strong className="text-blue-300">Group General Manager (Operations & Sustainability)</strong> at AJ Group, managing multi-factory operations, sustainability initiatives, and buyer compliance for global brands.
            </p>
            <p className="text-slate-400 leading-relaxed mb-4">
              Holds an MBA in HRM, LLB, and multiple international certifications in Quality, Environmental, and Occupational Safety Management Systems — ensuring industry-leading standards across all functions.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Recognized for exceptional audit performance, including a <strong className="text-white">98% Audit Success Rate</strong> and partnerships with top global buyers such as <span className="text-white">Inditex, Walmart, H&M, LPP, and GEMO</span>.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { label: 'Current Role', value: 'Group General Manager — AJ Group' },
              { label: 'Location', value: 'Azimpur, Dhaka — 1205, Bangladesh' },
              { label: 'Email', value: 'mamin24ph@gmail.com', href: 'mailto:mamin24ph@gmail.com' },
              { label: 'Phone', value: '+880 1717 037339', href: 'tel:+8801717037339' },
              { label: 'LinkedIn', value: 'linkedin.com/in/mamin24ph', href: 'https://www.linkedin.com/in/mamin24ph' },
              { label: 'Experience', value: '19+ Years in Industry' },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-4 py-3 border-b border-slate-800/60">
                <span className="w-32 text-slate-500 text-sm flex-shrink-0">{item.label}</span>
                {item.href ? (
                  <a href={item.href} className="text-blue-400 hover:text-blue-300 font-medium text-sm transition-colors">{item.value}</a>
                ) : (
                  <span className="text-white font-medium text-sm">{item.value}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Expertise grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {expertise.map(e => (
            <div key={e.title}
              className="bg-[#0d1428] border border-slate-700/40 rounded-2xl p-6 hover:border-blue-500/40 hover:bg-[#101835] transition-all duration-300 group">
              <div className="text-3xl mb-3">{e.icon}</div>
              <h4 className="text-white font-semibold mb-2 group-hover:text-blue-300 transition-colors">{e.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">{e.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
