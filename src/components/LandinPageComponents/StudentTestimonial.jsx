import React from 'react';
import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';

const rowOneItems = [
  {
    type: 'stat',
    topText: 'বার্ষিক পরীক্ষা ২০২৫',
    number: '৩০০০+',
    bottomText: 'শিক্ষার্থীর ১ম, ২য় ও ৩য় স্থান অর্জন',
    gradient: 'from-emerald-600 via-green-700 to-teal-900 border-emerald-400/30',
  },
  {
    type: 'image',
    src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=500&auto=format&fit=crop&q=60',
    alt: 'Students celebrating',
  },
  {
    type: 'stat',
    topText: 'বিগত ৪ বছরে একাডেমিক কোর্সে',
    number: '৭.৫ লাখ+',
    bottomText: 'শিক্ষার্থীকে পড়িয়েছি',
    gradient: 'from-teal-500 via-emerald-600 to-cyan-800 border-teal-300/30',
  },
  {
    type: 'image',
    src: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=500&auto=format&fit=crop&q=60',
    alt: 'Award ceremony',
  },
  {
    type: 'stat',
    topText: 'প্রাথমিক বৃত্তি পরীক্ষা ২০২৫',
    number: '২৯০০+',
    bottomText: 'শিক্ষার্থীর বৃত্তি অর্জন',
    gradient: 'from-orange-500 via-red-600 to-rose-900 border-orange-400/30',
  },
  {
    type: 'image',
    src: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=500&auto=format&fit=crop&q=60',
    alt: 'Stage program',
  },
];

const rowTwoItems = [
  {
    type: 'image',
    src: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=500&auto=format&fit=crop&q=60',
    alt: 'Happy students with medals',
  },
  {
    type: 'stat',
    topText: 'বার্ষিক পরীক্ষা ২০২৬',
    number: '৬০০+',
    bottomText: 'শিক্ষার্থী সারাদেশে ১ম',
    gradient: 'from-amber-500 via-orange-600 to-stone-900 border-amber-300/30',
  },
  {
    type: 'image',
    src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&auto=format&fit=crop&q=60',
    alt: 'Group of students',
  },
  {
    type: 'stat',
    topText: 'জুনিয়র বৃত্তি পরীক্ষা ২০২৫',
    number: '২১০০+',
    bottomText: 'শিক্ষার্থীর বৃত্তি অর্জন',
    gradient: 'from-fuchsia-600 via-purple-700 to-indigo-950 border-fuchsia-400/30',
  },
  {
    type: 'image',
    src: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=500&auto=format&fit=crop&q=60',
    alt: 'Student achievement',
  },
  {
    type: 'stat',
    topText: 'এসএসসি পরীক্ষা ২০২৫',
    number: '৮৫১৪+',
    bottomText: 'শিক্ষার্থীর A+ অর্জন',
    gradient: 'from-blue-600 via-indigo-700 to-slate-900 border-blue-400/30',
  },
];

const milestones = [
  {
    year: '2015',
    title: 'যাত্রা শুরু',
    description: 'বিনামূল্যে মানসম্মত শিক্ষা সবার হাতে পৌঁছে দেওয়ার লক্ষ্য নিয়ে শুরু।',
    color: 'text-emerald-400',
    hoverBorder: 'hover:border-emerald-400/40',
  },
  {
    year: '2020',
    title: 'ইংরেজি পড়ানো শুরু',
    description: 'দেশের প্রথম স্ট্রাকচার্ড অনলাইন Spoken English ও IELTS প্রোগ্রাম।',
    color: 'text-rose-400',
    hoverBorder: 'hover:border-rose-400/40',
  },
  {
    year: '2021',
    title: 'ক্লাস 6 থেকে HSC পড়ানো শুরু',
    description: 'সারাবছর লাইভ ক্লাস ও পরীক্ষা নিয়ে অনলাইন ব্যাচ চালু।',
    color: 'text-amber-400',
    hoverBorder: 'hover:border-amber-400/40',
  },
  {
    year: '2024',
    title: 'প্রথম অফলাইন সেন্টার',
    description: 'অনলাইনের পাশাপাশি ঢাকার প্রাণকেন্দ্রে সরাসরি ক্লাসের অভিজ্ঞতা।',
    color: 'text-cyan-400',
    hoverBorder: 'hover:border-cyan-400/40',
  },
  {
    year: '2026',
    title: 'আজ',
    description: 'দেড় কোটি শিক্ষার্থী ফ্রিতে এবং ৭.৫ লাখ শিক্ষার্থী পেমেন্ট করে পড়ছে।',
    color: 'text-pink-500',
    hoverBorder: 'hover:border-pink-500/40',
  },
];

const MarqueeRow = ({ items, duration = 28 }) => {
  const duplicatedItems = [...items, ...items];

  return (
    <div className="flex overflow-hidden py-2">
      <motion.div
        className="flex shrink-0 gap-4 pr-4"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration: duration,
        }}
      >
        {duplicatedItems.map((item, idx) => (
          <div
            key={idx}
            className="shrink-0 overflow-hidden rounded-2xl transition-transform duration-300 hover:scale-[1.03]"
          >
            {item.type === 'stat' ? (
              <div
                className={`flex h-36 w-64 flex-col items-center justify-center rounded-2xl border bg-gradient-to-br p-4 text-center shadow-lg sm:h-40 sm:w-72 ${item.gradient}`}
              >
                <span className="text-xs font-medium text-white/85 sm:text-sm">
                  {item.topText}
                </span>
                <span className="my-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {item.number}
                </span>
                <span className="text-xs font-medium text-white/90 sm:text-sm">
                  {item.bottomText}
                </span>
              </div>
            ) : (
              <div className="h-36 w-52 overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:h-40 sm:w-60">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            )}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default function StudentTestimonial() {
  return (
    <section
      className="relative w-full overflow-hidden bg-black py-20 text-white"
      style={{ fontFamily: "'Hind Siliguri', sans-serif" }}
    >
      {/* Subtle top red/amber glow connecting from the Hero section */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[800px] -translate-x-1/2 rounded-full bg-red-700/30 blur-[100px]" />

      {/* Section Title */}
      <div className="relative z-10 mx-auto mb-12 max-w-4xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-amber-400/30 bg-amber-500/10 shadow-[0_0_40px_rgba(245,158,11,0.3)]"
        >
          <Trophy className="h-8 w-8 text-amber-400" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl"
        >
          শিক্ষার্থীদের সাফল্যই <br />
          <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-amber-200 bg-clip-text text-transparent">
            আমাদের অর্জন!
          </span>
        </motion.h2>
      </div>

      {/* Infinite Right-to-Left Marquee Rows with Edge Fades */}
      <div className="relative z-10 space-y-2">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-gradient-to-r from-black to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 bg-gradient-to-l from-black to-transparent sm:w-32" />

        <MarqueeRow items={rowOneItems} duration={26} />
        <MarqueeRow items={rowTwoItems} duration={32} />
      </div>

      {/* 11 Years Milestone Timeline */}
      <div className="relative z-10 mx-auto mt-20 max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.h3
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center text-2xl font-bold text-white sm:text-3xl"
        >
          ১১ বছর ধরে বাংলাদেশের শিক্ষার্থীদের বিশ্বস্ত সঙ্গী
        </motion.h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {milestones.map((item, idx) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className={`flex flex-col items-center rounded-2xl border border-white/10 bg-[#121212] p-6 text-center transition-colors duration-300 ${item.hoverBorder}`}
            >
              <span className={`text-2xl font-extrabold tracking-wide ${item.color}`}>
                {item.year}
              </span>
              <h4 className="mt-3 text-base font-bold leading-snug text-white">
                {item.title}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-white/70 sm:text-sm">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}