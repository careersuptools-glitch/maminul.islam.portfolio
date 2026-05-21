const experiences = [
  {
    company: 'AJ Group',
    role: 'Group General Manager (Operations & Sustainability)',
    duration: 'June 2020 – Present',
    current: true,
    duties: [
      'Lead overall factory operations ensuring efficiency and discipline.',
      'Manage production planning, capacity, and manpower utilization.',
      'Ensure successful audits across international standards (BSCI, WRAP, Sedex, SLCP, GOTS, ISO – QMS, EMS, OCS, GRS, Oeko-Tex 100 etc.).',
      'Liaise with government bodies (Labor Court, CMM Court, High Court, BGMEA, RSC, Alliance, RCC and DIFE) to ensure legal compliance.',
      'Ensure compliance with buyer standards, regulatory requirements and code of conduct.',
      'Align operations with business goals and production targets.',
      'Implement lean practices to improve productivity.',
      'Ensure building, fire, electrical, boiler and other safety measures.',
      'Monitor production performance and drive improvements.',
      'Ensure labor compliance and strong industrial relations.',
    ],
  },
  {
    company: 'AJ Group',
    role: 'General Manager (HR, Admin & Compliance)',
    duration: 'February 2018 – May 2020',
    current: false,
    duties: [
      'Managed HR, administration and compliance functions at group level.',
      'Directed audit preparation and execution for international buyers.',
      'Oversaw employee relations, recruitment and performance management.',
    ],
  },
  {
    company: 'AJI & AB Group',
    role: 'Assistant General Manager (AGM) / Manager',
    duration: 'February 2016 – January 2018',
    current: false,
    duties: [
      'Led HR, admin, and compliance functions aligned with business goals.',
      'Ensured labor law and buyer compliance standards.',
      'Oversaw recruitment, performance, and employee relations.',
      'Managed factory administration, security, and discipline.',
      'Handled audits, certifications, and regulatory coordination.',
    ],
  },
  {
    company: 'Noman Group',
    role: 'Manager',
    duration: 'January 2015 – February 2016',
    current: false,
    duties: [
      'Managed HR and compliance operations across group factories.',
      'Successfully introduced first OCS & GOTS Audits for the group.',
    ],
  },
  {
    company: 'Masco Group of Industries',
    role: 'Manager',
    duration: 'September 2012 – December 2014',
    current: false,
    duties: [
      'Managed HR, admin and compliance functions.',
      'Coordinated leadership and mid-level management programs.',
    ],
  },
  {
    company: 'Babylon Group',
    role: 'Assistant Manager / Senior Officer',
    duration: 'May 2007 – August 2012',
    current: false,
    duties: [
      'Started career as Senior Officer, promoted to Assistant Manager.',
      'Received Best Officer Award from Babylon Group.',
      'Built foundational expertise in HR, admin and labor compliance.',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-[#0a0f1e]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-2">Career Journey</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white">Work Experience</h2>
          <div className="mt-4 mx-auto w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-slate-700/60 hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <div key={i} className="relative md:pl-16">
                {/* Dot */}
                <div className={`absolute left-[18px] top-6 w-4 h-4 rounded-full border-2 hidden md:block ${
                  exp.current ? 'bg-blue-500 border-blue-400 shadow-lg shadow-blue-500/40' : 'bg-slate-700 border-slate-500'
                }`} />

                <div className={`bg-[#0d1428] border rounded-2xl p-6 lg:p-8 transition-all duration-300 hover:border-blue-500/40 ${
                  exp.current ? 'border-blue-500/30' : 'border-slate-700/40'
                }`}>
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-white font-bold text-lg">{exp.role}</h3>
                        {exp.current && (
                          <span className="px-2.5 py-0.5 bg-emerald-500/15 text-emerald-400 text-xs font-semibold rounded-full border border-emerald-500/30">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-blue-400 font-semibold">{exp.company}</p>
                    </div>
                    <span className="px-4 py-1.5 bg-slate-800 text-slate-300 text-sm rounded-lg border border-slate-700/50 flex-shrink-0">
                      {exp.duration}
                    </span>
                  </div>

                  <ul className="space-y-2">
                    {exp.duties.map((d, j) => (
                      <li key={j} className="flex items-start gap-3 text-slate-400 text-sm">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
