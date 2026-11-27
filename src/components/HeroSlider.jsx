import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const slides = [
  {
    title: 'Fresh Groceries, Delivered Fast',
    text: 'Get up to 30% off on your first order.',
    cta: 'Shop now',
    to: '/products',
    bg: 'from-green-500 to-emerald-700',
  },
  {
    title: 'Latest Electronics',
    text: 'Phones, laptops and accessories at the best prices.',
    cta: 'Browse categories',
    to: '/categories',
    bg: 'from-sky-500 to-indigo-700',
  },
  {
    title: 'Top Brands In One Place',
    text: 'Discover products from the brands you love.',
    cta: 'View brands',
    to: '/brands',
    bg: 'from-orange-400 to-rose-600',
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 4000);
    return () => clearInterval(t);
  }, []);

  const s = slides[index];

  return (
    <section className="relative overflow-hidden rounded-xl">
      <div className={`flex h-64 flex-col items-start justify-center bg-gradient-to-r ${s.bg} p-8 text-white md:h-80 md:p-16`}>
        <h1 className="mb-3 max-w-xl text-3xl font-extrabold md:text-5xl">{s.title}</h1>
        <p className="mb-6 max-w-md text-base opacity-90 md:text-lg">{s.text}</p>
        <Link to={s.to} className="rounded-md bg-white px-6 py-3 font-semibold text-gray-900 hover:bg-gray-100">
          {s.cta}
        </Link>
      </div>

      <button
        aria-label="Previous"
        onClick={() => setIndex((index - 1 + slides.length) % slides.length)}
        className="absolute left-3 top-1/2 h-9 w-9 -translate-y-1/2 rounded-full bg-white/30 text-white hover:bg-white/50"
      >
        <i className="fa-solid fa-chevron-left" />
      </button>
      <button
        aria-label="Next"
        onClick={() => setIndex((index + 1) % slides.length)}
        className="absolute right-3 top-1/2 h-9 w-9 -translate-y-1/2 rounded-full bg-white/30 text-white hover:bg-white/50"
      >
        <i className="fa-solid fa-chevron-right" />
      </button>

      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            aria-label={`Slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2.5 w-2.5 rounded-full ${i === index ? 'bg-white' : 'bg-white/50'}`}
          />
        ))}
      </div>
    </section>
  );
}