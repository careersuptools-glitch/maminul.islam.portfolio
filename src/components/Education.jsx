const education = [
  {
    degree: 'L.L.B.',
    field: 'Bachelor of Law',
    major: 'Law',
    institution: 'National University',
    year: '2017',
    result: 'Second Class',
    icon: '⚖️',
  },
  {
    degree: 'M.B.A.',
    field: 'Master of Business Administration',
    major: 'Human Resource Management',
    institution: 'Prime University',
    year: '2012',
    result: 'CGPA 2.9',
    icon: '🎓',
  },
  {
    degree: 'B.A.',
    field: 'Bachelor of Arts',
    major: 'Philosophy',
    institution: 'National University',
    year: '2009',
    result: 'Second Class',
    icon: '📖',
  },
]

export default function Education() {
  return (
    <section id="education" className="py-24 bg-[#0a0f1e]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-2">Academic Background</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white">Education</h2>
          <div className="mt-4 mx-auto w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {education.map((edu, i) => (
            <div key={i}
              className="bg-[#0d1428] border border-slate-700/40 rounded-2xl p-7 hover:border-blue-500/40 transition-all duration-300 group relative overflow-hidden">
              {/* Background glow */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/5 rounded-full blur-2xl group-hover:bg-blue-600/10 transition-all" />

              <div className="text-4xl mb-5">{edu.icon}</div>
              <div className="mb-1">
                <span className="px-2.5 py-0.5 bg-blue-600/15 text-blue-400 text-xs font-bold rounded">{edu.degree}</span>
              </div>
              <h3 className="text-white font-bold text-lg mt-2 mb-1">{edu.field}</h3>
              <p className="text-blue-300 text-sm font-medium mb-4">Major: {edu.major}</p>

              <div className="space-y-2 pt-4 border-t border-slate-800">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Institution</span>
                  <span className="text-slate-300 font-medium">{edu.institution}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Year</span>
                  <span className="text-slate-300 font-medium">{edu.year}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Result</span>
                  <span className="text-emerald-400 font-semibold">{edu.result}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
