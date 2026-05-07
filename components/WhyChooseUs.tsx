import { Check, X, Home, Coffee, BookOpen } from 'lucide-react'

const rows = [
  { feature: 'Silent, No-Distraction Zone',    sv: true,  home: false, cafe: false },
  { feature: '100 Mbps Dedicated WiFi',        sv: true,  home: false, cafe: false },
  { feature: 'Zero Social Distractions',       sv: true,  home: false, cafe: false },
  { feature: 'Ergonomic Seating',              sv: true,  home: true,  cafe: false },
  { feature: '24/7 Power Backup',              sv: true,  home: false, cafe: false },
  { feature: 'AC Climate Control',             sv: true,  home: false, cafe: true  },
  { feature: 'Focused Study Community',        sv: true,  home: false, cafe: false },
  { feature: 'Secure Personal Locker',         sv: true,  home: false, cafe: false },
  { feature: 'Desktop Computer Access',        sv: true,  home: false, cafe: false },
  { feature: 'Predictable Monthly Cost',       sv: true,  home: true,  cafe: false },
]

export default function WhyChooseUs() {
  return (
    <section id="why" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-700 dark:text-emerald-300 text-sm font-medium mb-4">
            The Digital Library Wala Difference
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
            Why{' '}
            <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
              We Win
            </span>{' '}
            Every Time
          </h2>
          <p className="max-w-xl mx-auto text-slate-500 dark:text-gray-400 text-lg">
            Stop compromising. See exactly what you get versus struggling at home or in a noisy café.
          </p>
        </div>

        {/* Comparison table */}
        <div className="bg-white dark:bg-transparent rounded-3xl border border-slate-200 dark:border-white/[0.06] overflow-hidden shadow-sm dark:shadow-none glass-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px]">
              <thead>
                <tr className="border-b border-slate-100 dark:border-white/[0.06]">
                  <th className="p-5 text-left text-xs font-bold text-slate-400 dark:text-gray-500 uppercase tracking-wider w-[45%]">
                    Feature
                  </th>
                  {[
                    { label: 'DL Wala', icon: BookOpen, highlight: true },
                    { label: 'At Home', icon: Home,     highlight: false },
                    { label: 'Café',    icon: Coffee,   highlight: false },
                  ].map(({ label, icon: Icon, highlight }) => (
                    <th
                      key={label}
                      className={`p-5 text-center ${highlight ? 'bg-violet-50 dark:bg-violet-600/8' : ''}`}
                    >
                      <div className="flex flex-col items-center gap-1.5">
                        <Icon
                          className={`w-5 h-5 ${
                            highlight
                              ? 'text-violet-600 dark:text-violet-400'
                              : 'text-slate-300 dark:text-gray-600'
                          }`}
                        />
                        <span
                          className={`text-sm font-bold ${
                            highlight
                              ? 'text-violet-700 dark:text-violet-300'
                              : 'text-slate-400 dark:text-gray-500'
                          }`}
                        >
                          {label}
                        </span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={`border-b border-slate-50 dark:border-white/[0.04] ${
                      i % 2 === 0 ? 'bg-slate-50/50 dark:bg-white/[0.015]' : ''
                    }`}
                  >
                    <td className="px-5 py-4 text-sm text-slate-700 dark:text-gray-300 font-medium">
                      {row.feature}
                    </td>
                    {[row.sv, row.home, row.cafe].map((val, colIdx) => (
                      <td
                        key={colIdx}
                        className={`px-5 py-4 text-center ${
                          colIdx === 0 ? 'bg-violet-50/50 dark:bg-violet-600/5' : ''
                        }`}
                      >
                        {val ? (
                          <span
                            className={`inline-flex w-6 h-6 rounded-full items-center justify-center ${
                              colIdx === 0
                                ? 'bg-violet-100 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400'
                                : 'bg-emerald-100 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                          </span>
                        ) : (
                          <span className="inline-flex w-6 h-6 rounded-full items-center justify-center bg-red-50 dark:bg-red-500/8 text-red-400 dark:text-red-500/50">
                            <X className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Callout */}
        <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-violet-50 to-indigo-50 dark:from-violet-600/8 dark:to-indigo-600/8 border border-violet-200 dark:border-violet-500/15 text-center">
          <p className="text-slate-700 dark:text-gray-300 font-medium mb-4">
            🎯{' '}
            <strong className="text-slate-900 dark:text-white">
              Your environment determines your output.
            </strong>{' '}
            Every hour lost to distractions is an hour your competition gains on you.
          </p>
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-px shadow-lg shadow-violet-500/20"
          >
            Claim Your Study Space Today
          </a>
        </div>
      </div>
    </section>
  )
}
