export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradient mesh */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1e] via-[#0d1a3a] to-[#0a0f1e]" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-700/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-700/10 rounded-full blur-3xl" />
        {/* Grid lines */}
        <div className="absolute inset-0 opacity-5"
          style={{backgroundImage: 'linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)', backgroundSize: '60px 60px'}} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16">
          {/* Text */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-blue-600/10 border border-blue-500/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-blue-300 text-sm font-medium">Available for Leadership Roles</span>
            </div>

            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-4">
              Maminul<br />
              <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Islam</span>
            </h1>

            <p className="text-xl lg:text-2xl text-blue-300 font-semibold mb-3">
              Group General Manager
            </p>
            <p className="text-slate-400 text-lg mb-8 max-w-xl">
              Operations & Sustainability Leader with <span className="text-white font-semibold">19+ years</span> of expertise in garment industry operations, HR, compliance, and audit management.
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-8 mb-10">
              {[
                { num: '19+', label: 'Years Experience' },
                { num: '98%', label: 'Audit Success' },
                { num: '6+', label: 'Major Groups' },
              ].map(s => (
                <div key={s.label} className="text-center lg:text-left">
                  <p className="text-3xl font-bold text-white">{s.num}</p>
                  <p className="text-slate-400 text-sm">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <a href="#experience"
                className="px-7 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-blue-900/40">
                View Experience
              </a>
              <a href="#contact"
                className="px-7 py-3 border border-slate-600 hover:border-blue-400 text-slate-300 hover:text-blue-400 font-semibold rounded-xl transition-all duration-200">
                Contact Me
              </a>
            </div>
          </div>

          {/* Photo */}
          <div className="relative flex-shrink-0">
            <div className="relative w-72 h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 blur-md opacity-40 scale-105" />
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 p-[3px]">
                <div className="w-full h-full rounded-full bg-[#0a0f1e] overflow-hidden">
                  <img
                    src="/maminul.png"
                    alt="Maminul Islam"
                    className="w-full h-full object-cover object-top scale-110"
                  />
                </div>
              </div>
              {/* Badge */}
              <div className="absolute -bottom-3 -right-3 bg-[#0d1a3a] border border-blue-500/40 rounded-xl px-4 py-2 shadow-xl">
                <p className="text-blue-300 text-xs font-semibold">AJ Group</p>
                <p className="text-white text-sm font-bold">Since 2018</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-500 hover:text-slate-300 transition-colors">
        <span className="text-xs">Scroll</span>
        <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </a>
    </section>
  )
}
