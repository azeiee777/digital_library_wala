import { ArrowRight, Zap } from 'lucide-react'

const WA = '919876543210'
const waLink = `https://wa.me/${WA}?text=${encodeURIComponent(
  'Hi! I\'d like to join Digital Library Wala 📚 Can you help me choose the right plan?'
)}`

export default function CTASection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden">
          {/* Layered gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-700 via-indigo-700 to-violet-900" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,_rgba(255,255,255,0.1)_0%,_transparent_60%)]" />

          {/* Dot grid */}
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)',
              backgroundSize: '22px 22px',
            }}
          />

          {/* Glow orbs */}
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-violet-400/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-indigo-400/20 rounded-full blur-3xl" />

          <div className="relative z-10 text-center py-16 px-6 sm:px-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/80 text-sm font-medium mb-6">
              <Zap className="w-3.5 h-3.5 fill-current" />
              Limited Seats — Only{' '}
              <strong className="text-white">12 spots</strong>{' '}
              left this month
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-5 leading-tight tracking-tight">
              Your Success Story
              <br />
              Starts Here.
            </h2>

            <p className="max-w-xl mx-auto text-violet-100 text-lg leading-relaxed mb-10">
              Every topper. Every rank-holder. Every achiever had one thing in common —{' '}
              <strong className="text-white">the right environment</strong>. Stop waiting for
              tomorrow. Your competition isn&apos;t.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white text-violet-700 font-bold text-base hover:bg-violet-50 transition-all duration-200 hover:-translate-y-0.5 shadow-2xl shadow-black/20"
              >
                Join on WhatsApp — Start Today
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="tel:+919876543210"
                className="inline-flex items-center justify-center px-8 py-4 rounded-2xl border-2 border-white/25 bg-white/10 hover:bg-white/20 text-white font-semibold text-base transition-all duration-200"
              >
                Call: +91 98765 43210
              </a>
            </div>

            <p className="mt-6 text-violet-200/60 text-sm">
              No commitment needed. Start with a ₹99 day pass and upgrade anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
