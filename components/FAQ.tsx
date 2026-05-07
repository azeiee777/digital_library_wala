'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const WA = '919876543210'

const faqs = [
  {
    q: 'What are your operating hours?',
    a: "Digital Library Wala is open 7 days a week, 365 days a year — from 6:00 AM to 10:00 PM daily (16 hours). We're open on all public holidays, weekends, and exam seasons so your study routine never gets disrupted.",
  },
  {
    q: 'Do I need to book a seat in advance?',
    a: 'Daily Pass holders can walk in (subject to availability). Weekly and Monthly members receive a dedicated desk and can reserve via WhatsApp. We recommend booking in advance during peak exam seasons to guarantee your preferred spot.',
  },
  {
    q: 'What is the WiFi speed and reliability?',
    a: 'We provide dedicated 100 Mbps fibre broadband with a 50 Mbps backup connection. Monthly members access a priority network with guaranteed bandwidth. Power-backed routers ensure 99.9% uptime even during outages.',
  },
  {
    q: 'Can I bring food and drinks inside?',
    a: 'Outside food is not permitted in study zones to maintain hygiene and silence. We have a designated refreshment corner. Tea and coffee are complimentary — 2 cups/day for Weekly, unlimited for Monthly members.',
  },
  {
    q: 'What locker facility is available?',
    a: "Every member gets a locker. Daily members receive a day-use locker at arrival. Weekly members have a personal numbered locker for 7 days. Monthly members get a dedicated locker for the entire month with their own key.",
  },
  {
    q: 'What is the noise and phone policy?',
    a: 'Study zones maintain strict silence. Mobile phones must be on silent. Calls and conversations are not permitted inside. We have a separate discussion room for group study or calls. Headphones are mandatory for audio content.',
  },
  {
    q: 'Are there any student discounts?',
    a: 'Yes! Students with a valid college ID get a 10% discount on Monthly Plans. We also offer group plans for study circles of 3+ members. Message us on WhatsApp for current offers and details.',
  },
  {
    q: 'How many seats are there? Will it get crowded?',
    a: "We have 80 silent study seats, 10 premium semi-private study pods, and 4 desktop workstations. We maintain strict capacity limits — never more than 85% occupancy. Monthly members always have a guaranteed dedicated desk.",
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-100 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 text-violet-700 dark:text-violet-300 text-sm font-semibold mb-5">
            Got Questions?
          </div>
          <h2
            id="faq-heading"
            className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4"
          >
            Frequently Asked{' '}
            <span className="bg-gradient-to-r from-violet-600 to-indigo-500 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Everything you need to know before walking through our doors.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3" role="list">
          {faqs.map((faq, i) => (
            <div
              key={i}
              role="listitem"
              className={`
                rounded-2xl border overflow-hidden transition-all duration-200
                bg-white dark:bg-[#0e1420]
                ${open === i
                  ? 'border-violet-400 dark:border-violet-500/40 shadow-sm shadow-violet-100 dark:shadow-none'
                  : 'border-slate-200 dark:border-white/[0.07] hover:border-slate-300 dark:hover:border-white/[0.12]'
                }
              `}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                aria-controls={`faq-answer-${i}`}
                id={`faq-question-${i}`}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-semibold text-slate-900 dark:text-white text-sm sm:text-base">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 ${
                    open === i
                      ? 'rotate-180 text-violet-500'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                  aria-hidden="true"
                />
              </button>

              <div
                id={`faq-answer-${i}`}
                role="region"
                aria-labelledby={`faq-question-${i}`}
                hidden={open !== i}
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  open === i ? 'max-h-64' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-5 pt-0 border-t border-slate-100 dark:border-white/[0.05]">
                  <p className="pt-4 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Still have questions */}
        <div className="mt-10 p-6 rounded-2xl bg-violet-50 dark:bg-violet-500/5 border border-violet-200 dark:border-violet-500/15 text-center">
          <p className="text-slate-600 dark:text-slate-300 text-sm font-medium mb-3">
            Still have a question? We&apos;re just a message away.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <a
              href="tel:+919876543210"
              className="text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 font-semibold text-sm transition-colors"
            >
              📞 +91 98765 43210
            </a>
            <span className="text-slate-300 dark:text-slate-600 hidden sm:inline" aria-hidden="true">·</span>
            <a
              href="mailto:hello@digitallibrarywala.in"
              className="text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 font-semibold text-sm transition-colors"
            >
              ✉️ hello@digitallibrarywala.in
            </a>
            <span className="text-slate-300 dark:text-slate-600 hidden sm:inline" aria-hidden="true">·</span>
            <a
              href={`https://wa.me/${WA}?text=${encodeURIComponent('Hi! I have a question about Digital Library Wala 📚')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 font-semibold text-sm transition-colors"
            >
              💬 WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
