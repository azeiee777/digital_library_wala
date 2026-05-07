import { CreditCard, CalendarCheck, Trophy } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: CreditCard,
    title: 'Choose Your Plan',
    description:
      'Pick from Daily, Weekly, or Monthly plans. No hidden charges, no long-term commitment required.',
    iconClass: 'bg-violet-100 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400',
    numClass: 'text-violet-200 dark:text-violet-900',
    ring: 'ring-violet-200 dark:ring-violet-500/20',
  },
  {
    number: '02',
    icon: CalendarCheck,
    title: 'Reserve Your Seat',
    description:
      'Book via WhatsApp or walk in. Monthly members get a dedicated desk — your spot is always ready.',
    iconClass: 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400',
    numClass: 'text-indigo-200 dark:text-indigo-900',
    ring: 'ring-indigo-200 dark:ring-indigo-500/20',
  },
  {
    number: '03',
    icon: Trophy,
    title: 'Focus & Achieve',
    description:
      'Walk in, sit down, and enter deep flow state. Hundreds of toppers built their success here.',
    iconClass: 'bg-cyan-100 dark:bg-cyan-500/20 text-cyan-600 dark:text-cyan-400',
    numClass: 'text-cyan-200 dark:text-cyan-900',
    ring: 'ring-cyan-200 dark:ring-cyan-500/20',
  },
]

export default function HowItWorks() {
  return (
    <section
      className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/60 dark:bg-[#080d18]"
      aria-labelledby="how-heading"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sm font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400 mb-3">
            Get Started in 3 Simple Steps
          </p>
          <h2
            id="how-heading"
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white"
          >
            As Simple as{' '}
            <span className="bg-gradient-to-r from-violet-600 to-indigo-500 bg-clip-text text-transparent">
              1 — 2 — 3
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {/* Connector line */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-11 left-[calc(33.33%+1.5rem)] right-[calc(33.33%+1.5rem)] h-px bg-gradient-to-r from-violet-300 via-indigo-300 to-cyan-300 dark:from-violet-500/25 dark:via-indigo-500/25 dark:to-cyan-500/25"
          />

          {steps.map((step) => {
            const Icon = step.icon
            return (
              <article
                key={step.number}
                className={`
                  group flex flex-col items-center text-center
                  bg-white dark:bg-[#0e1420]
                  border border-slate-200 dark:border-white/[0.07]
                  ring-2 ${step.ring}
                  rounded-2xl p-7
                  shadow-sm dark:shadow-none
                  hover:-translate-y-1.5 hover:shadow-md dark:hover:shadow-black/30
                  transition-all duration-300
                `}
              >
                <div className="relative mb-5">
                  <div
                    className={`w-20 h-20 rounded-2xl ${step.iconClass} flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}
                  >
                    <Icon className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <span
                    aria-hidden="true"
                    className={`absolute -top-3 -right-3 text-5xl font-black ${step.numClass} leading-none select-none`}
                  >
                    {step.number}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {step.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
