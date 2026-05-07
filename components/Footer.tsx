import { BookOpen, Phone, Mail, MapPin, Instagram, Twitter, Youtube } from 'lucide-react'

const links = {
  Explore: [
    { label: 'Features',      href: '#features' },
    { label: 'Gallery',       href: '#gallery' },
    { label: 'Pricing Plans', href: '#pricing' },
    { label: 'Testimonials',  href: '#testimonials' },
    { label: 'FAQ',           href: '#faq' },
  ],
  Plans: [
    { label: 'Daily Pass — ₹99',      href: '#pricing' },
    { label: 'Weekly Plan — ₹499',    href: '#pricing' },
    { label: 'Monthly Plan — ₹1,499', href: '#pricing' },
    { label: 'Group Plans',           href: '#pricing' },
  ],
  Company: [
    { label: 'About Us',       href: '#' },
    { label: 'Careers',        href: '#' },
    { label: 'Blog',           href: '#' },
    { label: 'Privacy Policy', href: '#' },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-white/[0.06] pt-16 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div className="leading-tight">
                <div className="text-[13px] font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Digital Library
                </div>
                <div className="text-[13px] font-extrabold text-violet-600 dark:text-violet-400 tracking-tight -mt-0.5">
                  Wala
                </div>
              </div>
            </a>
            <p className="text-slate-500 dark:text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              Your premium silent study space and digital library. Built for serious students who
              refuse to settle for anything less than their best.
            </p>

            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-3 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white text-sm transition-colors group"
                >
                  <Phone className="w-4 h-4 text-violet-500 group-hover:text-violet-600 dark:group-hover:text-violet-300 flex-shrink-0" />
                  +91 98765 43210
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@digitallibrarywala.in"
                  className="flex items-center gap-3 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white text-sm transition-colors group"
                >
                  <Mail className="w-4 h-4 text-violet-500 group-hover:text-violet-600 dark:group-hover:text-violet-300 flex-shrink-0" />
                  hello@digitallibrarywala.in
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm text-slate-500 dark:text-gray-400">
                  <MapPin className="w-4 h-4 text-violet-500 mt-0.5 flex-shrink-0" />
                  <span>
                    123, Study Lane, Knowledge Park,
                    <br />
                    New Delhi — 110001
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-5">
                {category}
              </h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors duration-200"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-200 dark:border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-400 dark:text-gray-600">
            © {new Date().getFullYear()} Digital Library Wala. All rights reserved. Built with ❤️ for
            serious students.
          </p>
          <div className="flex items-center gap-2">
            {[
              { Icon: Instagram, label: 'Instagram' },
              { Icon: Twitter,   label: 'Twitter' },
              { Icon: Youtube,   label: 'YouTube' },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/[0.04] hover:bg-slate-200 dark:hover:bg-white/[0.08] flex items-center justify-center text-slate-400 dark:text-gray-500 hover:text-slate-700 dark:hover:text-white transition-all duration-200"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
