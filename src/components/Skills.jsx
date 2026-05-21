const softSkills = [
  { name: 'Strategic Communication', level: 95 },
  { name: 'Situational Leadership', level: 92 },
  { name: 'Decision Making', level: 90 },
  { name: 'Conflict Management', level: 88 },
  { name: 'Emotional Intelligence', level: 87 },
  { name: 'Negotiation', level: 85 },
]

const technicalSkills = [
  'Operations Management',
  'HR Management',
  'Compliance Management',
  'Audit Management',
  'Labor Law',
  'Industrial Relations',
  'Sustainability (ESG)',
  'Lean Manufacturing',
  'ISO 9001:2015',
  'ISO 14001:2015',
  'ISO 45001:2018',
  'BSCI / Amfori',
  'WRAP',
  'Sedex / SMETA',
  'SLCP',
  'GOTS / OCS / GRS',
  'Oeko-Tex 100',
  'SA-8000',
  'Production Planning',
  'Buyer Management',
  'MS Office Suite',
  'AI Tools (ChatGPT, Gemini)',
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#080d1c]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-2">Capabilities</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white">Skills & Expertise</h2>
          <div className="mt-4 mx-auto w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Soft Skills with bars */}
          <div>
            <h3 className="text-white font-bold text-xl mb-8 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-sm">🧠</span>
              Soft Skills
            </h3>
            <div className="space-y-5">
              {softSkills.map(s => (
                <div key={s.name}>
                  <div className="flex justify-between mb-2">
                    <span className="text-slate-300 text-sm font-medium">{s.name}</span>
                    <span className="text-blue-400 text-sm font-semibold">{s.level}%</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full"
                      style={{ width: `${s.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills as tags */}
          <div>
            <h3 className="text-white font-bold text-xl mb-8 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-sm">⚙️</span>
              Technical & Domain Skills
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {technicalSkills.map(skill => (
                <span key={skill}
                  className="px-3.5 py-1.5 bg-[#0d1428] border border-slate-700/50 text-slate-300 text-sm rounded-lg hover:border-blue-500/50 hover:text-blue-300 transition-colors cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
