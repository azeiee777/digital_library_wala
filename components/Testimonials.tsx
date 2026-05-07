import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'UPSC Aspirant — CSE 2025',
    avatar: 'PS',
    rating: 5,
    content:
      'Digital Library Wala completely transformed my preparation. Went from 4-hour scattered sessions at home to 9-hour deep focus here. Cleared Prelims on the very first attempt. This place is nothing short of magic.',
    accent: {
      border: 'border-l-violet-500',
      avatar: 'bg-violet-100 text-violet-700 dark:bg-violet-500/25 dark:text-violet-300',
      quote: 'text-violet-200 dark:text-violet-800',
    },
  },
  {
    name: 'Rahul Verma',
    role: 'B.Tech Final Year, NIT Delhi',
    avatar: 'RV',
    rating: 5,
    content:
      'The 100 Mbps WiFi is a game-changer for downloading course content. But the real difference is the silence — I can code for 6 hours straight without a single interruption. Absolutely worth every rupee.',
    accent: {
      border: 'border-l-indigo-500',
      avatar: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/25 dark:text-indigo-300',
      quote: 'text-indigo-200 dark:text-indigo-800',
    },
  },
  {
    name: 'Ananya Singh',
    role: 'CA Final Student',
    avatar: 'AS',
    rating: 5,
    content:
      'Six months of monthly membership before CA Finals. The environment, the discipline, and 60+ focused students around you — I attribute a huge part of my success to Digital Library Wala.',
    accent: {
      border: 'border-l-amber-500',
      avatar: 'bg-amber-100 text-amber-700 dark:bg-amber-500/25 dark:text-amber-300',
      quote: 'text-amber-200 dark:text-amber-800',
    },
  },
  {
    name: 'Karan Mehta',
    role: 'Remote Software Developer',
    avatar: 'KM',
    rating: 5,
    content:
      "Best investment I've made for my productivity. Better than any co-working space I've tried at twice the price. The monthly plan is phenomenal value — I've literally 3x'd my output since joining.",
    accent: {
      border: 'border-l-emerald-500',
      avatar: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/25 dark:text-emerald-300',
      quote: 'text-emerald-200 dark:text-emerald-800',
    },
  },
  {
    name: 'Neha Gupta',
    role: 'NEET Aspirant',
    avatar: 'NG',
    rating: 5,
    content:
      "I was failing to focus at home and in cafés. The silent zone here is exactly what I needed. My daily study hours doubled in the first week. The results followed automatically. Highly recommend!",
    accent: {
      border: 'border-l-rose-500',
      avatar: 'bg-rose-100 text-rose-700 dark:bg-rose-500/25 dark:text-rose-300',
      quote: 'text-rose-200 dark:text-rose-800',
    },
  },
  {
    name: 'Arjun Patel',
    role: 'SSC CGL Aspirant',
    avatar: 'AP',
    rating: 5,
    content:
      'Being surrounded by 60+ serious students pushes you to work harder without anyone saying a word. The motivation is infectious. Best ₹499 I spend every week — completely non-negotiable for me.',
    accent: {
      border: 'border-l-cyan-500',
      avatar: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-500/25 dark:text-cyan-300',
      quote: 'text-cyan-200 dark:text-cyan-800',
    },
  },
]

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/60 dark:bg-[#080d18]"
    >
      <div className="max-w-7xl mx-auto">

        {/* ── Header ─────────────────────────────────── */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-400/30 text-rose-700 dark:text-rose-300 text-sm font-semibold mb-5">
            <Star className="w-3.5 h-3.5 fill-rose-500 text-rose-500" aria-hidden="true" />
            4.9 / 5 from 500+ verified reviews
          </div>
          <h2
            id="testimonials-heading"
            className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-5"
          >
            Students Who{' '}
            <span className="bg-gradient-to-r from-rose-500 to-amber-500 bg-clip-text text-transparent">
              Changed Their Game
            </span>
          </h2>
          <p className="max-w-xl mx-auto text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
            Real words from real members who stopped making excuses and started making progress.
          </p>
        </div>

        {/* ── Cards grid ─────────────────────────────── */}
        <ul
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          aria-label="Student testimonials"
        >
          {testimonials.map((t) => (
            <li key={t.name}>
              <article
                className={`
                  h-full flex flex-col
                  bg-white dark:bg-[#0e1420]
                  border border-slate-200 dark:border-white/[0.07]
                  border-l-4 ${t.accent.border}
                  rounded-2xl p-6
                  shadow-sm dark:shadow-none
                  hover:-translate-y-1 hover:shadow-md dark:hover:shadow-black/30
                  transition-all duration-300
                `}
              >
                {/* Quote icon */}
                <Quote
                  className={`w-8 h-8 mb-4 fill-current ${t.accent.quote}`}
                  aria-hidden="true"
                />

                {/* Stars */}
                <div
                  className="flex gap-0.5 mb-4"
                  aria-label={`${t.rating} out of 5 stars`}
                  role="img"
                >
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                {/* Content */}
                <p className="text-slate-700 dark:text-slate-200 text-sm leading-relaxed flex-1 mb-6">
                  &ldquo;{t.content}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-white/[0.06]">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${t.accent.avatar}`}
                    aria-hidden="true"
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                      {t.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {t.role}
                    </p>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {/* ── Aggregate rating strip ─────────────────── */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5" aria-label="4.9 out of 5 stars overall" role="img">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" aria-hidden="true" />
              ))}
            </div>
            <span className="font-bold text-slate-900 dark:text-white">4.9 / 5</span>
            <span className="text-slate-500 dark:text-slate-400">overall rating</span>
          </div>
          <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
          <span className="text-slate-500 dark:text-slate-400">
            <span className="font-bold text-slate-900 dark:text-white">500+</span> happy members
          </span>
          <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
          <span className="text-slate-500 dark:text-slate-400">
            <span className="font-bold text-slate-900 dark:text-white">98%</span> would recommend
          </span>
        </div>
      </div>
    </section>
  )
}
