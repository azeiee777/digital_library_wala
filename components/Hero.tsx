import Image from 'next/image'
import { ArrowRight, Star, Users, Wifi, Clock } from 'lucide-react'

const bottomStats = [
  { icon: Wifi, value: '100 Mbps', label: 'Dedicated WiFi' },
  { icon: Clock, value: '6 AM–10 PM', label: 'Open Daily' },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden dot-grid bg-gradient-to-br from-violet-50/70 via-transparent to-indigo-50/40 dark:from-transparent dark:to-transparent">
      {/* Gradient orbs — visible in dark, subtle in light */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-48 -left-48 w-[700px] h-[700px] rounded-full bg-violet-600/8 dark:bg-violet-600/10 blur-3xl" />
        <div className="absolute top-24 right-0 w-[500px] h-[500px] rounded-full bg-indigo-600/6 dark:bg-indigo-700/8 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 w-[800px] h-[350px] rounded-full bg-cyan-500/5 dark:bg-indigo-900/20 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16 items-center">

          {/* ── Left: Text content ── */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-violet-500/10 dark:bg-violet-500/10 border border-violet-300 dark:border-violet-500/20 text-violet-700 dark:text-violet-300 text-sm font-medium mb-7">
              <span className="w-2 h-2 rounded-full bg-violet-500 animate-pulse" />
              #1 Premium Study Space — Zero Distractions Guaranteed
            </div>

            {/* H1 */}
            <h1 className="text-5xl sm:text-6xl lg:text-[66px] xl:text-[72px] font-extrabold tracking-tight leading-[1.04] mb-6 text-slate-900 dark:text-white">
              Stop Struggling
              <br />
              at Home.{' '}
              <span className="bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-500 bg-clip-text text-transparent">
                Start Winning
              </span>
              <br />
              Here.
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-slate-500 dark:text-gray-400 leading-relaxed mb-9 max-w-lg">
              <strong className="text-slate-800 dark:text-gray-200 font-semibold">
                Digital Library Wala
              </strong>{' '}
              is a premium silent study space built for UPSC aspirants, CA students, engineers &
              serious achievers. Ultra-fast WiFi, ergonomic seating, zero distractions.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="#pricing"
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-base shadow-xl shadow-violet-500/30 transition-all duration-300 hover:shadow-violet-500/45 hover:-translate-y-0.5"
              >
                View Plans & Join Today
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#gallery"
                className="inline-flex items-center justify-center px-7 py-4 rounded-2xl border border-indigo-200 dark:border-white/10 bg-white/60 dark:bg-white/[0.04] hover:bg-indigo-50 dark:hover:bg-white/[0.08] text-slate-700 dark:text-white font-semibold text-base transition-all duration-300 hover:-translate-y-0.5"
              >
                See Inside
              </a>
            </div>

            {/* Bottom stats (small) */}
            <div className="flex flex-wrap gap-5">
              {bottomStats.map(({ icon: Icon, value, label }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-500/10 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white leading-none">{value}</div>
                    <div className="text-xs text-slate-400 dark:text-gray-500">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Hero Image ── */}
          <div className="relative hidden lg:block">
            {/* Main image */}
            <div className="relative h-[540px] xl:h-[600px] rounded-3xl overflow-hidden shadow-2xl shadow-violet-500/15 ring-1 ring-violet-200 dark:ring-white/8">
              <Image
                src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=720&q=85&auto=format&fit=crop"
                alt="Digital Library Wala — premium silent study space interior"
                fill
                priority
                sizes="50vw"
                className="object-cover"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/10 to-transparent" />

              {/* Bottom card inside image */}
              <div className="absolute bottom-5 left-5 right-5">
                <div className="glass-card rounded-2xl px-5 py-4 flex items-center justify-between">
                  <div>
                    <p className="text-slate-900 dark:text-white text-sm font-bold">📍 New Delhi, India</p>
                    <p className="text-slate-500 dark:text-gray-400 text-xs mt-0.5">Open 6 AM – 10 PM · All 365 days</p>
                  </div>
                  <div className="px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/25">
                    <span className="text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Open Now
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating stat — top left */}
            <div className="absolute -left-8 top-10 glass-card rounded-2xl p-4 shadow-xl shadow-black/5 dark:shadow-black/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet-100 dark:bg-violet-500/15 flex items-center justify-center">
                  <Users className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                </div>
                <div>
                  <div className="text-xl font-extrabold text-slate-900 dark:text-white leading-none">500+</div>
                  <div className="text-xs text-slate-400 dark:text-gray-500 mt-0.5">Happy Members</div>
                </div>
              </div>
            </div>

            {/* Floating stat — bottom right */}
            <div className="absolute -right-8 bottom-28 glass-card rounded-2xl p-4 shadow-xl shadow-black/5 dark:shadow-black/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-500/15 flex items-center justify-center">
                  <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                </div>
                <div>
                  <div className="text-xl font-extrabold text-slate-900 dark:text-white leading-none">4.9/5</div>
                  <div className="text-xs text-slate-400 dark:text-gray-500 mt-0.5">Member Rating</div>
                </div>
              </div>
            </div>

            {/* Decorative ring */}
            <div className="absolute -inset-4 rounded-[36px] border border-dashed border-violet-200 dark:border-violet-500/10 -z-10" />
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#F4F6FF] dark:from-[#060A16] to-transparent pointer-events-none" />
    </section>
  )
}
