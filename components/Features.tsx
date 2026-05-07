import {
  VolumeX,
  Wifi,
  Zap,
  Wind,
  Monitor,
  Shield,
  BookOpen,
  Coffee,
  CheckCircle2,
} from 'lucide-react'

const features = [
  {
    id: 'silent',
    icon: VolumeX,
    title: 'Dead Silent Environment',
    description:
      'Strict zero-noise policy enforced at all times. Acoustically optimised study zones eliminate every distraction so you can enter deep flow state.',
    highlights: ['Zero noise tolerance', 'Acoustic panels', 'No phone calls allowed'],
    badge: '0 dB Enforced',
    accent: {
      icon: 'bg-violet-100 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400',
      badge: 'bg-violet-100 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-500/20',
      bar: 'bg-violet-500',
      dot: 'bg-violet-400',
    },
  },
  {
    id: 'wifi',
    icon: Wifi,
    title: 'Ultra-Fast WiFi',
    description:
      'Dedicated 100 Mbps fibre internet with a 50 Mbps backup line. Stream lectures, download resources, and attend video calls without a single lag.',
    highlights: ['100 Mbps dedicated', '50 Mbps backup line', '99.9% uptime'],
    badge: 'With Backup Line',
    accent: {
      icon: 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400',
      badge: 'bg-indigo-100 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/20',
      bar: 'bg-indigo-500',
      dot: 'bg-indigo-400',
    },
  },
  {
    id: 'power',
    icon: Zap,
    title: '24/7 Power Backup',
    description:
      'UPS and generator backup ensure 100% uptime. Never lose your work to a power cut — your laptop stays charged mid-session, always.',
    highlights: ['UPS + generator', 'Charging points at every desk', '100% uptime guarantee'],
    badge: '100% Uptime',
    accent: {
      icon: 'bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400',
      badge: 'bg-amber-100 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-500/20',
      bar: 'bg-amber-500',
      dot: 'bg-amber-400',
    },
  },
  {
    id: 'security',
    icon: Shield,
    title: 'Safe & Secure — 24/7',
    description:
      'Your belongings and data are protected at all times. CCTV surveillance and keycard access mean you can focus entirely on studying.',
    highlights: ['CCTV surveillance', 'Keycard entry', 'Personal lockers'],
    badge: 'Zero Incidents',
    accent: {
      icon: 'bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400',
      badge: 'bg-rose-100 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-500/20',
      bar: 'bg-rose-500',
      dot: 'bg-rose-400',
    },
  },
  {
    id: 'ac',
    icon: Wind,
    title: 'Climate Controlled',
    description:
      'Optimal 22–24°C maintained year-round. Perfect comfort whether it\'s peak summer or freezing winter — always ideal inside.',
    highlights: ['22–24°C year-round', 'Air purifiers installed', 'No sweating, no shivering'],
    badge: '22–24°C Always',
    accent: {
      icon: 'bg-cyan-100 dark:bg-cyan-500/20 text-cyan-600 dark:text-cyan-400',
      badge: 'bg-cyan-100 dark:bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-500/20',
      bar: 'bg-cyan-500',
      dot: 'bg-cyan-400',
    },
  },
  {
    id: 'computers',
    icon: Monitor,
    title: 'Desktop Workstations',
    description:
      'High-performance computers pre-loaded with MS Office, PDF readers, and browsers. Perfect when you need more power than a laptop.',
    highlights: ['4 desktop systems', 'MS Office pre-installed', 'High-speed local printers'],
    badge: 'All Software Included',
    accent: {
      icon: 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400',
      badge: 'bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/20',
      bar: 'bg-emerald-500',
      dot: 'bg-emerald-400',
    },
  },
  {
    id: 'library',
    icon: BookOpen,
    title: 'Digital Resource Library',
    description:
      'Curated study materials, past year question papers, and reference books — everything a serious student needs, right at your desk.',
    highlights: ['1000+ study resources', 'Past year papers', 'Practice test series'],
    badge: '1000+ Resources',
    accent: {
      icon: 'bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400',
      badge: 'bg-purple-100 dark:bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-500/20',
      bar: 'bg-purple-500',
      dot: 'bg-purple-400',
    },
  },
  {
    id: 'coffee',
    icon: Coffee,
    title: 'Complimentary Refreshments',
    description:
      'Free tea & coffee for Weekly and Monthly members. A calm refreshment corner — recharge, then get back to it.',
    highlights: ['2 cups/day for Weekly', 'Unlimited for Monthly', 'Filtered water always free'],
    badge: 'Weekly & Monthly',
    accent: {
      icon: 'bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400',
      badge: 'bg-orange-100 dark:bg-orange-500/15 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-500/20',
      bar: 'bg-orange-500',
      dot: 'bg-orange-400',
    },
  },
]

export default function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-700 dark:text-cyan-300 text-sm font-semibold mb-5">
            Everything You Need to Excel
          </div>
          <h2
            id="features-heading"
            className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-5"
          >
            Built for{' '}
            <span className="bg-gradient-to-r from-cyan-500 to-violet-500 bg-clip-text text-transparent">
              Deep Focus
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-500 dark:text-slate-400 text-lg leading-relaxed">
            Every detail of Digital Library Wala is engineered to eliminate distractions and
            amplify your productivity. No compromises, ever.
          </p>
        </div>

        {/* Feature cards grid */}
        <ul
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          aria-label="Features of Digital Library Wala"
        >
          {features.map((f) => {
            const Icon = f.icon
            return (
              <li key={f.id} className="flex">
                <article
                  className="
                    group flex flex-col w-full
                    bg-white dark:bg-[#0e1420]
                    border border-slate-200 dark:border-white/[0.07]
                    rounded-2xl overflow-hidden
                    shadow-sm dark:shadow-none
                    hover:-translate-y-1 hover:shadow-md dark:hover:shadow-black/30
                    transition-all duration-300
                  "
                >
                  {/* Colored top bar */}
                  <div className={`h-1 w-full ${f.accent.bar}`} aria-hidden="true" />

                  <div className="flex flex-col flex-1 p-6">
                    {/* Icon */}
                    <div
                      className={`w-11 h-11 rounded-xl ${f.accent.icon} flex items-center justify-center mb-5 flex-shrink-0`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2 leading-snug">
                      {f.title}
                    </h3>

                    {/* Description */}
                    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-5">
                      {f.description}
                    </p>

                    {/* Highlights list */}
                    <ul className="space-y-1.5 mb-5 flex-1" aria-label={`${f.title} highlights`}>
                      {f.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                          <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${f.accent.dot}`} aria-hidden="true" />
                          {h}
                        </li>
                      ))}
                    </ul>

                    {/* Badge */}
                    <span
                      className={`inline-flex items-center self-start gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${f.accent.badge}`}
                    >
                      <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                      {f.badge}
                    </span>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>

        {/* Trust strip */}
        <div
          className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-slate-400 dark:text-slate-500 text-sm"
          aria-label="Additional trust indicators"
        >
          {[
            '✅ No hidden charges',
            '✅ Open 365 days',
            '✅ Flexible plans',
            '✅ Instant WhatsApp support',
          ].map((t) => (
            <span key={t} className="font-medium">{t}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
