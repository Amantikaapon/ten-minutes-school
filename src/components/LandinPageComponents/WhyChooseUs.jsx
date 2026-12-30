import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Megaphone, Phone, StickyNote } from 'lucide-react';

const YOUTUBE_EMBED_URL = 'https://www.youtube.com/embed/dQw4w9WgXcQ';

const problemCards = [
  {
    titlePrefix: 'সন্তানের ',
    titleHighlight: 'পড়ায় মন বসে না?',
    highlightColor: 'text-red-500',
    iconBg: 'bg-red-100 text-red-500',
    borderColor: 'border-red-100',
    points: [
      'প্রশ্ন করে করে, Practically দেখিয়ে পড়ানো হয়',
      'LIVE ক্লাসে ধাপে ধাপে পুরো সিলেবাস কমপ্লিট',
      'বোরিং লেকচার নয়, অ্যানিমেশন ও কুইজে পড়াশোনা',
    ],
  },
  {
    titlePrefix: 'সন্তানের ',
    titleHighlight: 'কনফিউশন থেকে যায়?',
    highlightColor: 'text-amber-500',
    iconBg: 'bg-amber-100 text-amber-500',
    borderColor: 'border-amber-100',
    points: [
      'ক্লাসের পরই HW চেক ও ফিডব্যাক',
      'TenTen AI: যেকোনো সময় তাৎক্ষণিক প্রশ্ন ও সমাধান',
      'প্রতিটি টপিকের সহজ হ্যান্ডনোট ও রেকর্ডেড ক্লাস',
    ],
  },
  {
    titlePrefix: 'সন্তান ',
    titleHighlight: 'পরীক্ষায় পারে না?',
    highlightColor: 'text-sky-500',
    iconBg: 'bg-sky-100 text-sky-500',
    borderColor: 'border-sky-100',
    points: [
      'ক্লাসেই খাতায় লিখে প্র্যাকটিস করবে ওয়ার্কশীটে',
      'প্রতিদিন MCQ, অধ্যায় শেষে MCQ + CQ পরীক্ষা',
      'নিয়মিত প্রগ্রেস রিপোর্ট সরাসরি অভিভাবকের ফোনে',
    ],
  },
];

const stackedBooks = [
  { label: 'ইংরেজি', bg: 'bg-sky-800 text-sky-100', width: 'w-28' },
  { label: 'তথ্য ও যোগাযোগ প্রযুক্তি', bg: 'bg-indigo-900 text-indigo-100', width: 'w-32' },
  { label: 'বাংলা', bg: 'bg-rose-900 text-rose-100', width: 'w-36' },
  { label: 'উচ্চতর গণিত', bg: 'bg-amber-900 text-amber-100', width: 'w-40' },
  { label: 'রসায়ন', bg: 'bg-purple-900 text-purple-100', width: 'w-36' },
];

export default function WhyChooseUs() {
  return (
    <section
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#f3c693] via-[#e9b37c] to-[#f8f6f2] pt-20 pb-20 text-neutral-900"
      style={{ fontFamily: "'Hind Siliguri', sans-serif" }}
    >
      {/* Subtle desk texture vignette */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 28px, rgba(120,60,15,0.08) 29px)',
        }}
      />

      {/* Sticky Note Accent (Desktop) */}
      <motion.div
        initial={{ opacity: 0, rotate: 6, x: 20 }}
        whileInView={{ opacity: 1, rotate: -3, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="absolute right-6 top-28 z-20 hidden w-36 rounded-sm border-t-4 border-amber-400/50 bg-[#fff275] p-3.5 text-center shadow-lg lg:right-16 lg:block"
      >
        <StickyNote className="mx-auto mb-1 h-4 w-4 text-amber-700/60" />
        <p className="text-sm font-bold leading-snug text-neutral-800">
          লাইভ ক্লাস <br />
          এক্সাম <br />
          হোমওয়ার্ক
        </p>
      </motion.div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <h2 className="text-3xl font-extrabold leading-tight text-neutral-900 sm:text-4xl md:text-5xl">
            ৬ষ্ঠ - দ্বাদশ শ্রেণি{' '}
            <span className="text-red-600">অনলাইন ব্যাচ</span>
          </h2>
          <p className="mt-2 text-xl font-bold text-neutral-900 sm:text-2xl md:text-3xl">
            যেভাবে বুঝে পড়লে পরীক্ষায় পারবে
          </p>
        </motion.div>

        {/* Horizontal Smartphone Mockup with YouTube Embed */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl"
        >
          <div className="relative rounded-[2rem] border-[6px] border-neutral-900 bg-neutral-950 p-2 shadow-[0_25px_60px_rgba(60,30,5,0.45)] sm:rounded-[2.5rem] sm:border-[10px] sm:p-3">
            <div className="pointer-events-none absolute left-2 top-1/2 hidden h-3 w-3 -translate-y-1/2 rounded-full bg-neutral-800 sm:block" />

            <div className="relative aspect-video w-full overflow-hidden rounded-[1.25rem] bg-black sm:rounded-[1.6rem]">
              <iframe
                src={YOUTUBE_EMBED_URL}
                title="Online Batch Class Preview"
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>

          <div className="mx-auto h-6 w-36 rounded-b-xl bg-gradient-to-b from-[#6e3b1f] to-[#4a2612] shadow-md sm:h-7 sm:w-44" />
          <div className="mx-auto h-2 w-48 rounded-full bg-black/25 blur-sm sm:w-60" />
        </motion.div>

        {/* 3 Problem-Solution Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {problemCards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className={`rounded-3xl border ${card.borderColor} bg-white p-6 shadow-[0_12px_30px_rgba(0,0,0,0.06)] transition-shadow hover:shadow-[0_16px_36px_rgba(0,0,0,0.1)]`}
            >
              <h3 className="mb-5 text-lg font-bold text-neutral-900 sm:text-xl">
                {card.titlePrefix}
                <span className={card.highlightColor}>{card.titleHighlight}</span>
              </h3>

              <ul className="space-y-3.5">
                {card.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${card.iconBg}`}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium leading-relaxed text-neutral-700 sm:text-base">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Admission Announcement Pill + Call CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-3"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-neutral-200 bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 shadow-sm">
            <Megaphone className="h-4 w-4 text-red-500" />
            <span>৬ষ্ঠ - ১০ম শ্রেণি ২০২৭ ব্যাচে ভর্তি চলছে...</span>
          </div>

          <a
            href="tel:16910"
            className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-neutral-800"
          >
            <Phone className="h-4 w-4 text-amber-400" />
            <span>কল করুন (16910)</span>
          </a>
        </motion.div>

        {/* Printed Master Book Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mt-8 overflow-hidden rounded-[2rem] border border-amber-500/20 bg-[#1a0508] px-6 py-10 text-white shadow-[0_24px_60px_rgba(26,5,8,0.3)] sm:px-10 md:py-12"
        >
          {/* Warm Sunset Gradient Overlay */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_40%,_rgba(245,158,11,0.55)_0%,_rgba(194,65,12,0.45)_38%,_rgba(26,5,8,0.95)_78%)]" />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Copy & CTA */}
            <div className="lg:col-span-6">
              <h3 className="text-3xl font-extrabold leading-tight sm:text-4xl">
                সাথে থাকছে প্রিন্টেড <br />
                মাস্টারবুক
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
                একাধিক সহায়ক বইয়ের ঝামেলা শেষ। বোর্ড প্রশ্ন বিশ্লেষণ, অনুশীলনীর সমাধান আর কঠিন টপিকের QR ভিডিও লেকচার, সব এক বইয়ে।
              </p>

              <motion.a
                href="#masterbook"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-bold text-neutral-950 shadow-md transition hover:bg-amber-50"
              >
                <span>মাস্টারবুক দেখো</span>
                <ArrowRight className="h-4 w-4" />
              </motion.a>
            </div>

            {/* Right Stacked Books & Featured Master Book */}
            <div className="flex flex-col items-center justify-center gap-6 sm:flex-row sm:items-end lg:col-span-6 lg:justify-end">
              {/* Stack + Floating AI Cube */}
              <div className="relative flex flex-col items-center">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
                  className="mb-2 flex h-14 w-16 items-center justify-center rounded-2xl border border-white/30 bg-gradient-to-br from-rose-500 via-fuchsia-600 to-amber-400 shadow-xl"
                >
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-white" />
                    <span className="h-1 w-4 rounded-full bg-white/90" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white" />
                  </div>
                </motion.div>

                <div className="flex flex-col items-center space-y-1">
                  {stackedBooks.map((book, idx) => (
                    <div
                      key={idx}
                      className={`flex h-7 items-center justify-center rounded-md border border-white/15 px-3 text-[11px] font-semibold shadow ${book.bg} ${book.width}`}
                    >
                      {book.label}
                    </div>
                  ))}
                </div>
              </div>

              {/* Hero Master Book Cover */}
              <motion.div
                whileHover={{ y: -6, rotate: -1 }}
                transition={{ duration: 0.25 }}
                className="relative flex h-60 w-44 flex-col justify-between rounded-r-2xl rounded-l-md border-l-8 border-red-950 bg-gradient-to-br from-red-700 via-red-800 to-rose-950 p-4 shadow-[0_20px_40px_rgba(0,0,0,0.5)] sm:h-64 sm:w-48"
              >
                <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-amber-200">
                  <span>MASTER BOOK</span>
                  <span className="rounded bg-white/15 px-1.5 py-0.5 text-white">HSC</span>
                </div>

                <div className="my-auto text-center">
                  <p className="text-xs font-medium text-amber-200/90">একাদশ-দ্বাদশ শ্রেণি</p>
                  <h4 className="mt-1 text-3xl font-extrabold text-white">বাংলা</h4>
                  <p className="mt-1 text-[11px] text-white/75">প্রথম ও দ্বিতীয় পত্র</p>
                </div>

                <div className="border-t border-white/15 pt-2 text-center text-[10px] text-amber-100/80">
                  QR ভিডিও লেকচার ও সমাধান
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}