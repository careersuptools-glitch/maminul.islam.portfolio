const certificates = [
  {
    name: 'Diploma in Quality Management & Productivity',
    issuer: 'BIM (Bangladesh Institute of Management)',
    year: '2025',
    color: 'from-blue-600 to-indigo-600',
    badge: '🏅',
  },
  {
    name: 'EMS 14001:2015 — Environmental Management System',
    issuer: 'ITC Bangladesh',
    year: '2022',
    color: 'from-emerald-600 to-teal-600',
    badge: '🌿',
  },
  {
    name: 'ISO 45001:2018 — Occupational Health & Safety Management',
    issuer: 'ITC Bangladesh',
    year: '2019',
    color: 'from-orange-600 to-amber-600',
    badge: '🦺',
  },
  {
    name: 'PGD in Compliance',
    issuer: 'Bangladesh Institute of Human Resources Management (BIHRM)',
    year: '2018',
    color: 'from-purple-600 to-violet-600',
    badge: '📜',
  },
  {
    name: 'ISO 9001:2015 — Quality Management System',
    issuer: 'ITC Bangladesh',
    year: '2018',
    color: 'from-blue-600 to-cyan-600',
    badge: '✅',
  },
  {
    name: 'SA-8000 Basic Auditor Training',
    issuer: 'Global Group of Companies',
    year: '2016',
    color: 'from-rose-600 to-pink-600',
    badge: '🔍',
  },
  {
    name: 'Benefits for Business and Workers',
    issuer: 'Impact',
    year: '2014',
    color: 'from-indigo-600 to-blue-600',
    badge: '💼',
  },
]

export default function Certificates() {
  return (
    <section id="certificates" className="py-24 bg-[#080d1c]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-2">Credentials</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white">Professional Certificates</h2>
          <div className="mt-4 mx-auto w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certificates.map((cert, i) => (
            <div key={i}
              className="bg-[#0d1428] border border-slate-700/40 rounded-2xl overflow-hidden hover:border-blue-500/40 hover:-translate-y-1 transition-all duration-300 group">
              {/* Color bar */}
              <div className={`h-1.5 bg-gradient-to-r ${cert.color}`} />
              <div className="p-6">
                <div className="text-3xl mb-4">{cert.badge}</div>
                <h3 className="text-white font-semibold text-sm leading-snug mb-3 group-hover:text-blue-200 transition-colors">
                  {cert.name}
                </h3>
                <p className="text-slate-500 text-xs mb-3">{cert.issuer}</p>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-800 text-slate-400 text-xs rounded-full border border-slate-700/50">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {cert.year}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
