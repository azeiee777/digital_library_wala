import Image from 'next/image'

const photos = [
  {
    src: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=600&q=85&auto=format&fit=crop',
    alt: 'Premium library interior with bookshelves',
    span: 'row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500&q=80&auto=format&fit=crop',
    alt: 'Student studying at desk with books',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&q=80&auto=format&fit=crop',
    alt: 'Modern clean study workspace',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500&q=80&auto=format&fit=crop',
    alt: 'Library bookshelves with books',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&q=80&auto=format&fit=crop',
    alt: 'Students studying together in silent space',
    span: '',
  },
]

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-300 text-sm font-medium mb-4">
            Step Inside
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
            Your{' '}
            <span className="bg-gradient-to-r from-cyan-500 to-indigo-500 bg-clip-text text-transparent">
              Study Sanctuary
            </span>{' '}
            Awaits
          </h2>
          <p className="max-w-xl mx-auto text-slate-500 dark:text-gray-400 text-lg">
            A space designed for deep focus — every corner crafted to help you study smarter and
            longer.
          </p>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[220px]">
          {photos.map((photo, i) => (
            <div
              key={i}
              className={`relative rounded-2xl overflow-hidden group ${photo.span} ${
                i === 0 ? 'md:row-span-2' : ''
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-white text-sm font-medium">{photo.alt}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-slate-400 dark:text-gray-500 text-sm mt-8">
          📍 Visit us at 123, Study Lane, Knowledge Park, New Delhi — Open 6 AM to 10 PM, Every Day
        </p>
      </div>
    </section>
  )
}
