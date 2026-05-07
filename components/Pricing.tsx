import { Check, Star } from 'lucide-react'

const WA = '919876543210'
const wa = (msg: string) =>
  `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`

const plans = [
  {
    name: 'Daily Pass',
    emoji: '⚡',
    price: '₹99',
    period: '/day',
    tagline: 'Perfect for occasional use or a trial visit.',
    features: [
      'Full-day access (6 AM – 10 PM)',
      'Ultra-fast WiFi',
      'Regular seating area',
      'Power outlet at desk',
      'Day-use personal locker',
      'Filtered water & amenities',
    ],
    cta: 'Get Day Pass on WhatsApp',
    waMsg:
      'Hi! I\'m interested in the *Daily Pass (₹99/day)* at Digital Library Wala 📚\n\nCan you confirm seat availability and help me get started today?',
    popular: false,
    card: 'bg-white dark:bg-[#0C1022] border-slate-200 dark:border-white/[0.07]',
    check: 'bg-slate-100 dark:bg-white/8 text-slate-500 dark:text-gray-400',
    ctas: 'border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-700 dark:text-white',
    savings: null,
  },
  {
    name: 'Weekly Plan',
    emoji: '🔥',
    price: '₹499',
    period: '/week',
    tagline: 'Most chosen by serious students. Best value.',
    badge: 'Most Popular',
    features: [
      '7-day access (6 AM – 10 PM)',
      'Priority 100 Mbps WiFi',
      'Ergonomic premium seating',
      'Power + USB charging at desk',
      'Dedicated locker for 7 days',
      'Tea & coffee — 2 cups/day',
      'Advance seat reservation',
      'Study progress tracker',
    ],
    cta: 'Start Weekly Plan on WhatsApp',
    waMsg:
      'Hi! I\'m interested in the *Weekly Plan (₹499/week)* at Digital Library Wala 📚\n\nCould you guide me through booking? I\'d like to start this week!',
    popular: true,
    card: 'bg-gradient-to-b from-violet-50 to-indigo-50 dark:from-violet-600/10 dark:to-indigo-600/10 border-violet-300 dark:border-violet-500/30',
    check: 'bg-violet-100 dark:bg-violet-500/15 text-violet-600 dark:text-violet-400',
    ctas: 'bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-xl shadow-violet-500/25',
    savings: 'Save 29% vs Daily',
  },
  {
    name: 'Monthly Plan',
    emoji: '👑',
    price: '₹1,499',
    period: '/month',
    tagline: 'For dedicated achievers committed to long-term success.',
    features: [
      '30-day access (6 AM – 10 PM)',
      'Exclusive bandwidth WiFi',
      'Premium semi-private study pod',
      'Power + USB + Wireless charging',
      'Personal locker all month',
      'Unlimited tea & coffee',
      'Priority seat reservation',
      'Desktop computer access',
      'Free printing — 50 pages/month',
      'Monthly progress review call',
    ],
    cta: 'Get Monthly Plan on WhatsApp',
    waMsg:
      'Hi! I\'m interested in the *Monthly Plan (₹1,499/month)* at Digital Library Wala 📚\n\nI\'d love to know more about the premium pod and all monthly member benefits. When can I visit?',
    popular: false,
    card: 'bg-white dark:bg-[#0C1022] border-amber-200 dark:border-amber-500/20',
    check: 'bg-amber-100 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400',
    ctas: 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white shadow-xl shadow-amber-500/20',
    savings: 'Save 50% vs Daily',
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full bg-violet-500/4 dark:bg-violet-600/4 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-700 dark:text-amber-300 text-sm font-medium mb-4">
            Simple, Transparent Pricing
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
            Choose Your{' '}
            <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
              Study Plan
            </span>
          </h2>
          <p className="max-w-xl mx-auto text-slate-500 dark:text-gray-400 text-lg">
            No hidden fees. No lock-in contracts. One tap to WhatsApp — we'll set everything up for you.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl border ${plan.card} p-8 flex flex-col transition-all duration-300 ${
                plan.popular
                  ? 'lg:scale-[1.04] shadow-2xl shadow-violet-500/10 dark:shadow-violet-900/30'
                  : 'hover:-translate-y-1 hover:shadow-lg dark:hover:shadow-black/20'
              }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-bold shadow-lg shadow-violet-500/30">
                  <Star className="w-3 h-3 fill-current" />
                  {plan.badge}
                </div>
              )}

              {/* Header */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{plan.emoji}</span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{plan.name}</h3>
                  </div>
                  {plan.savings && (
                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-semibold border border-emerald-200 dark:border-emerald-500/15">
                      {plan.savings}
                    </span>
                  )}
                </div>
                <p className="text-slate-400 dark:text-gray-400 text-sm">{plan.tagline}</p>
              </div>

              {/* Price */}
              <div className="flex items-end gap-1.5 mb-8">
                <span className="text-5xl font-extrabold text-slate-900 dark:text-white leading-none">
                  {plan.price}
                </span>
                <span className="text-slate-400 dark:text-gray-400 pb-1">{plan.period}</span>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${plan.check}`}
                    >
                      <Check className="w-2.5 h-2.5" />
                    </span>
                    <span className="text-slate-600 dark:text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA — opens WhatsApp with pre-filled message */}
              <a
                href={wa(plan.waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-3.5 rounded-2xl font-semibold text-center text-sm transition-all duration-200 hover:-translate-y-px ${plan.ctas}`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-slate-400 dark:text-gray-500 text-sm mt-8">
          All plans include access to weekly community study sessions.{' '}
          <a
            href={`https://wa.me/${WA}?text=${encodeURIComponent('Hi! Do you offer student discounts at Digital Library Wala? 📚')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-violet-600 dark:text-violet-400 hover:underline"
          >
            Student discount available — ask us on WhatsApp.
          </a>
        </p>
      </div>
    </section>
  )
}
