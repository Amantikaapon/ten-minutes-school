import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const tracksTop = [
  {
    title: 'Kids (KG to Class 5)',
    description:
      'ছোটবেলা থেকেই ইংরেজির ভয় কাটানো। গল্প, গেম ও অ্যাক্টিভিটির মাধ্যমে শুদ্ধ উচ্চারণ, ভোকাবুলারি এবং অ্যাবাকাসে দ্রুত হিসাব শেখা।',
    image:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&auto=format&fit=crop&q=60',
    badges: [
      { label: 'KIDS ENGLISH', sub: 'KG - CLASS 5', accent: 'text-amber-300 border-amber-400/30' },
      { label: 'ABACUS MIND MATH', sub: 'KG - CLASS 5', accent: 'text-rose-300 border-rose-400/30' },
    ],
  },
  {
    title: 'Junior (Class 6 to Class 10)',
    description:
      'স্কুলের পড়ার বাইরে বাস্তব জীবনে ইংরেজি বলা। প্রেজেন্টেশন, ডিবেট ও গ্রুপ স্পিকিংয়ের মাধ্যমে জড়তা কাটিয়ে সাবলীল হয়ে ওঠা।',
    image:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&auto=format&fit=crop&q=60',
    badges: [
      { label: 'SPOKEN ENGLISH Jr.', sub: 'CLASS 6-10', accent: 'text-sky-300 border-sky-400/30' },
      { label: 'ENGLISH SPEAKING PRACTICE', sub: 'CLASS 6-10', accent: 'text-emerald-300 border-emerald-400/30' },
    ],
  },
];

const seniorTrack = {
  title: 'Senior (English, IELTS & Study Abroad)',
  description:
    'ইউনিভার্সিটি, ক্যারিয়ার বা বিদেশে উচ্চশিক্ষার লক্ষ্যপূরণে মক টেস্ট, ওয়ান-টু-ওয়ান ফিডব্যাক এবং IELTS ব্যান্ড স্কোর বাড়ানোর পূর্ণ গাইডলাইন।',
  image:
    'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=900&auto=format&fit=crop&q=60',
  badges: [
    { label: 'SPOKEN ENGLISH', sub: 'FOUNDATION', accent: 'text-rose-300 border-rose-400/30' },
    { label: 'IELTS PROGRAMME', sub: 'ACADEMIC & GT', accent: 'text-red-300 border-red-400/30' },
    { label: 'STUDY ABROAD', sub: 'GUIDANCE', accent: 'text-amber-300 border-amber-400/30' },
  ],
};

const branches = [
  { name: 'বনশ্রী', address: 'প্লট ১, ব্লক সি, হাউস ১১, মেইন রোড, বনশ্রী, ঢাকা' },
  { name: 'উত্তরা', address: 'বাড়ি ৮, রোড ২, সেক্টর ৭, উত্তরা, ঢাকা' },
  { name: 'মগবাজার', address: 'বাড়ি ৩, ফ্ল্যাট ২০৪, আউটার সার্কুলার রোড, মগবাজার, ঢাকা' },
  { name: 'পান্থপথ', address: 'বাড়ি ২, হাউস ১৪৭/এ/১, গ্রিন রোড, পান্থপথ, ঢাকা' },
  { name: 'মোহাম্মদপুর', address: 'বাড়ি ৩২, রোড ১১/এ, সাতমসজিদ রোড, মোহাম্মদপুর, ঢাকা' },
  { name: 'মিরপুর', address: 'বাড়ি ৭, ফ্ল্যাট ১১৪, মিরপুর-১০, ঢাকা' },
];

const campusPhotos = [
  {
    src: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=700&auto=format&fit=crop&q=60',
    alt: 'Classroom session',
  },
  {
    src: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=700&auto=format&fit=crop&q=60',
    alt: 'Speaking corner',
  },
  {
    src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=700&auto=format&fit=crop&q=60',
    alt: 'Interactive teacher',
  },
  {
    src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&auto=format&fit=crop&q=60',
    alt: 'Modern lounge',
  },
  {
    src: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=700&auto=format&fit=crop&q=60',
    alt: 'Group learning',
  },
  {
    src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=700&auto=format&fit=crop&q=60',
    alt: 'Student workshop',
  },
];

export default function OfflineCentersSection() {
  const marqueePhotos = [...campusPhotos, ...campusPhotos];

  return (
    <section
      className="relative w-full overflow-hidden bg-[#070709] py-20 text-white"
      style={{ fontFamily: "'Hind Siliguri', sans-serif" }}
    >
      {/* Ambient red/amber glow */}
      <div className="pointer-events-none absolute -bottom-32 left-1/2 h-[420px] w-[960px] -translate-x-1/2 rounded-full bg-red-800/25 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
            অফলাইনে গল্প-খেলায় <br />
            ইংরেজি ও গণিত শেখা
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-white/65 sm:text-sm">
            ইন্টারঅ্যাক্টিভ লেকচার, মজার সব অ্যাক্টিভিটি ও ব্যতিক্রমী ইফেক্টিভ লার্নিং কনটেন্ট সহকারে এত সাবলীলভাবে কেউ আগে ইংরেজি শেখায়নি।
          </p>
        </motion.div>

        {/* Top Row: Kids & Junior Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {tracksTop.map((track, idx) => (
            <motion.div
              key={track.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="overflow-hidden rounded-3xl border border-white/12 bg-[#141215]/90 p-4 shadow-2xl backdrop-blur-md sm:p-5"
            >
              <div className="h-52 w-full overflow-hidden rounded-2xl border border-white/10">
                <img
                  src={track.image}
                  alt={track.title}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="max-w-sm">
                  <h3 className="text-xl font-bold text-white">{track.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                    {track.description}
                  </p>
                  <a
                    href="#explore"
                    className="group mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-bold text-neutral-950 transition hover:bg-amber-50"
                  >
                    <span>এক্সপ্লোর</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>

                <div className="flex shrink-0 flex-col gap-2 sm:w-36">
                  {track.badges.map((badge) => (
                    <div
                      key={badge.label}
                      className={`rounded-lg border bg-black/60 px-2.5 py-2 text-center ${badge.accent}`}
                    >
                      <div className="text-[11px] font-extrabold leading-tight">
                        {badge.label}
                      </div>
                      <div className="mt-0.5 text-[9px] uppercase tracking-wider text-white/60">
                        {badge.sub}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Full-Width Senior Card */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mt-6 overflow-hidden rounded-3xl border border-white/12 bg-[#141215]/90 p-4 shadow-2xl backdrop-blur-md sm:p-5"
        >
          <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
            <div className="h-56 overflow-hidden rounded-2xl border border-white/10 lg:col-span-6 lg:h-64">
              <img
                src={seniorTrack.image}
                alt={seniorTrack.title}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                loading="lazy"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center lg:col-span-6">
              <div className="max-w-md">
                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  {seniorTrack.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/65 sm:text-sm">
                  {seniorTrack.description}
                </p>
                <a
                  href="#senior-explore"
                  className="group mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-bold text-neutral-950 transition hover:bg-amber-50 sm:text-sm"
                >
                  <span>এক্সপ্লোর</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>

              <div className="flex shrink-0 flex-col gap-2 sm:w-36">
                {seniorTrack.badges.map((badge) => (
                  <div
                    key={badge.label}
                    className={`rounded-lg border bg-black/60 px-2.5 py-2 text-center ${badge.accent}`}
                  >
                    <div className="text-[11px] font-extrabold leading-tight">
                      {badge.label}
                    </div>
                    <div className="mt-0.5 text-[9px] uppercase tracking-wider text-white/60">
                      {badge.sub}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Branches Row */}
        <div className="mt-14">
          <h3 className="mb-5 text-xl font-bold text-white sm:text-2xl">
            আপনার বাসার কাছেই আমাদের ব্রাঞ্চ
          </h3>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {branches.map((branch) => (
              <a
                key={branch.name}
                href={`#branch-${branch.name}`}
                className="group rounded-xl border border-white/10 bg-white/[0.04] p-3.5 transition hover:border-amber-400/40 hover:bg-white/[0.08]"
              >
                <div className="flex items-center gap-1 text-sm font-bold text-white group-hover:text-amber-300">
                  <span>{branch.name}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
                <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-white/55">
                  {branch.address}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Right-to-Left Campus Photo Marquee */}
      <div className="relative z-10 mt-10 overflow-hidden py-2">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-14 bg-gradient-to-r from-[#070709] to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-14 bg-gradient-to-l from-[#070709] to-transparent sm:w-28" />

        <motion.div
          className="flex w-max gap-3.5 pr-3.5"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            repeat: Infinity,
            ease: 'linear',
            duration: 28,
          }}
        >
          {marqueePhotos.map((photo, idx) => (
            <div
              key={idx}
              className="h-32 w-52 shrink-0 overflow-hidden rounded-xl border border-white/12 bg-white/5 sm:h-36 sm:w-60"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}