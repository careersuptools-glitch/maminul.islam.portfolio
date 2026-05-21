export default function Contact() {
  const contactItems = [
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      label: 'Email',
      value: 'mamin24ph@gmail.com',
      href: 'mailto:mamin24ph@gmail.com',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      label: 'Phone',
      value: '+880 1717 037339',
      href: 'tel:+8801717037339',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      label: 'Location',
      value: 'Azimpur, Dhaka – 1205, Bangladesh',
      href: null,
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
      label: 'LinkedIn',
      value: 'linkedin.com/in/mamin24ph',
      href: 'https://www.linkedin.com/in/mamin24ph',
    },
  ]

  return (
    <section id="contact" className="py-24 bg-[#0a0f1e]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-2">Get In Touch</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white">Contact</h2>
          <div className="mt-4 mx-auto w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-br from-[#0d1428] to-[#101835] border border-slate-700/40 rounded-3xl p-10 text-center mb-10">
            <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-5 ring-2 ring-blue-500/40">
              <img src="/maminul.png" alt="Maminul Islam" className="w-full h-full object-cover object-top scale-110" />
            </div>
            <h3 className="text-white font-bold text-2xl mb-1">Maminul Islam</h3>
            <p className="text-blue-400 font-medium mb-4">Group General Manager — Operations & Sustainability</p>
            <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed mb-8">
              Open to discussing leadership opportunities, advisory roles, and industry collaborations in garment operations, compliance, and sustainability.
            </p>
            <a href="mailto:mamin24ph@gmail.com"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-colors duration-200 shadow-lg shadow-blue-900/40">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Send an Email
            </a>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {contactItems.map((item, i) => (
              <div key={i}
                className="flex items-center gap-4 bg-[#0d1428] border border-slate-700/40 rounded-2xl p-5 hover:border-blue-500/40 transition-all duration-200 group">
                <div className="w-10 h-10 rounded-xl bg-blue-600/15 border border-blue-500/20 flex items-center justify-center text-blue-400 flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-slate-500 text-xs mb-0.5">{item.label}</p>
                  {item.href ? (
                    <a href={item.href}
                      className="text-slate-200 text-sm font-medium hover:text-blue-300 transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-slate-200 text-sm font-medium">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
