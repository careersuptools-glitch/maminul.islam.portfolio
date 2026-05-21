const trainings = [
  {
    title: 'Bangladesh Labor (Amendment) Act, 2018 & Formation of PC & Safety Committee',
    organizer: 'SRM Consultants',
  },
  {
    title: 'Implementation of Amfori BSCI Code of Conduct',
    organizer: 'CAP',
  },
  {
    title: 'Due Diligence and Grievance Mechanism',
    organizer: 'Act:onAid',
  },
  {
    title: 'GOTS and OCS Requirement',
    organizer: 'Global Sustainable Certification Services Ltd.',
  },
  {
    title: 'How to Prepare a Factory Compliance Audit',
    organizer: 'Bdjobs Training',
  },
  {
    title: 'Effluent Treatment Plant (ETP) and Waste Management',
    organizer: 'Sustainable Management System Inc.',
  },
  {
    title: 'Supply Chain Security Management',
    organizer: 'Bdjobs.Com Ltd.',
  },
  {
    title: 'Leadership Mid-Level Management',
    organizer: 'Masco Group',
  },
  {
    title: 'Principles of Management Systems',
    organizer: 'Consulting Service International Ltd.',
  },
  {
    title: 'Industrial Relations & Grievance Handling',
    organizer: 'GIZ',
  },
  {
    title: 'Corporate Law & Practice',
    organizer: 'Bdjobs Training',
  },
  {
    title: 'Management of Fire Safety & BNBC/NFPA Requirements',
    organizer: 'Bdjobs Training',
  },
]

export default function Training() {
  return (
    <section id="training" className="py-24 bg-[#080d1c]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-2">Professional Development</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white">Training & Workshops</h2>
          <div className="mt-4 mx-auto w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {trainings.map((t, i) => (
            <div key={i}
              className="flex gap-4 items-start bg-[#0d1428] border border-slate-700/40 rounded-xl p-5 hover:border-blue-500/30 transition-all duration-200 group">
              <div className="w-8 h-8 rounded-lg bg-blue-600/15 border border-blue-500/20 flex items-center justify-center flex-shrink-0 text-blue-400 font-bold text-sm mt-0.5">
                {i + 1}
              </div>
              <div>
                <p className="text-slate-200 text-sm font-medium leading-snug group-hover:text-white transition-colors mb-1">
                  {t.title}
                </p>
                <p className="text-slate-500 text-xs">{t.organizer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
