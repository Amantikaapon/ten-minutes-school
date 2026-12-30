import React from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  Download,
  Video,
  HelpCircle,
  Star,
  Smartphone,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';

const stats = [
  {
    value: '১৭ মিলিয়ন+',
    label: 'মোট শিক্ষার্থী',
    sub: 'ওয়েবসাইট ও অ্যাপ মিলিয়ে',
    icon: Users,
    accent: 'from-amber-400 to-orange-500',
    border: 'hover:border-amber-400/40',
  },
  {
    value: '৫০ লাখ+',
    label: 'অ্যাপ ডাউনলোড',
    sub: 'Google Play Store-এ',
    icon: Download,
    accent: 'from-emerald-400 to-teal-500',
    border: 'hover:border-emerald-400/40',
  },
  {
    value: '৫০,০০০+',
    label: 'ফ্রি ভিডিও লেকচার',
    sub: 'একাডেমিক ও স্কিলস',
    icon: Video,
    accent: 'from-sky-400 to-blue-500',
    border: 'hover:border-sky-400/40',
  },
  {
    value: '৪০,০০০+',
    label: 'কুইজ ও মডেল টেস্ট',
    sub: 'তাৎক্ষণিক মূল্যায়নসহ',
    icon: HelpCircle,
    accent: 'from-rose-400 to-pink-500',
    border: 'hover:border-rose-400/40',
  },
];

const appFeatures = [
  'ইন্টারনেট ছাড়াই ডাউনলোড করে অফলাইনে ক্লাস দেখার সুবিধা',
  'লাইভ ক্লাস, কুইজ, পোল ও TenTen AI ডাউট-সলভিং সাপোর্ট',
  'প্রতিদিনের রুটিন, পরীক্ষার রেজাল্ট ও স্মার্ট নোটস এক অ্যাপে',
];

export default function PlatformStat() {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#070709] py-20 text-white"
      style={{ fontFamily: "'Hind Siliguri', sans-serif" }}
    >
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[380px] w-[900px] -translate-x-1/2 rounded-full bg-orange-600/15 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-12 text-center"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-amber-400 sm:text-sm">
            আমাদের পরিসংখ্যান
          </p>
          <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
            দেশের সবচেয়ে বড়{' '}
            <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-red-400 bg-clip-text text-transparent">
              অনলাইন ক্লাসরুম
            </span>
          </h2>
        </motion.div>

        {/* 4-Column Statistics Grid */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className={`group rounded-2xl border border-white/10 bg-[#121114]/90 p-5 text-center backdrop-blur-md transition-colors duration-300 sm:p-6 ${item.border}`}
              >
                <div
                  className={`mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${item.accent} text-neutral-950 shadow-lg`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {item.value}
                </div>
                <div className="mt-1 text-sm font-semibold text-white/90 sm:text-base">
                  {item.label}
                </div>
                <div className="mt-0.5 text-[11px] text-white/55 sm:text-xs">
                  {item.sub}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* App Download Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mt-14 overflow-hidden rounded-[2rem] border border-white/12 bg-gradient-to-br from-[#1d0906] via-[#131012] to-[#0c0a0b] p-7 shadow-2xl sm:p-10 lg:p-12"
        >
          {/* Decorative Right Horizon Glow */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-amber-500/20 blur-[100px]" />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Content & Store Buttons */}
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1 text-xs font-medium text-amber-300">
                <Smartphone className="h-3.5 w-3.5" />
                <span>মোবাইল অ্যাপ ডাউনলোড করুন</span>
              </div>

              <h3 className="text-2xl font-extrabold leading-snug text-white sm:text-3xl md:text-4xl">
                শিখুন যেকোনো জায়গা থেকে, <br />
                যখন-তখন — এক অ্যাপেই সব!
              </h3>

              <ul className="mt-5 space-y-2.5">
                {appFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-white/75 sm:text-base"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Store Badges */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                {/* Google Play Store Button */}
                <motion.a
                  href="https://play.google.com/store/apps/details?id=com.a10minuteschool.tenminuteschool"
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex items-center gap-3 rounded-xl border border-white/20 bg-white px-5 py-3 text-neutral-950 shadow-lg transition hover:bg-amber-50"
                >
                  <svg className="h-7 w-7 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a1.99 1.99 0 01-.61-1.43V3.244c0-.56.23-1.066.609-1.43zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
                  </svg>
                  <div className="text-left leading-tight">
                    <div className="text-[10px] font-medium uppercase tracking-wide text-neutral-600">
                      GET IT ON
                    </div>
                    <div className="flex items-center gap-1 text-base font-bold">
                      <span>Google Play</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </motion.a>

                {/* Apple App Store Button */}
                <motion.a
                  href="https://apps.apple.com/us/app/10-minute-school/id1577061772"
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-white backdrop-blur-md transition hover:border-amber-400/50 hover:bg-white/15"
                >
                  <svg className="h-7 w-7 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.68-.83 1.14-1.99 1.01-3.14-.98.04-2.16.65-2.86 1.47-.63.72-1.18 1.9-1.03 3.03 1.09.08 2.2-.54 2.88-1.36z" />
                  </svg>
                  <div className="text-left leading-tight">
                    <div className="text-[10px] font-medium uppercase tracking-wide text-white/70">
                      Download on the
                    </div>
                    <div className="flex items-center gap-1 text-base font-bold">
                      <span>App Store</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </motion.a>
              </div>
            </div>

            {/* Right Rating Card & Phone Summary */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-sm rounded-3xl border border-white/15 bg-black/50 p-6 backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <div className="text-xs text-white/60">Google Play Rating</div>
                    <div className="mt-1 flex items-center gap-1.5">
                      <span className="text-2xl font-extrabold text-white">4.5</span>
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${i < 4 ? 'fill-amber-400' : 'fill-amber-400/50'}`}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="mt-0.5 text-[11px] text-white/55">301K+ রিভিউ</div>
                  </div>

                  <div className="h-12 w-px bg-white/10" />

                  <div className="text-right">
                    <div className="text-xs text-white/60">App Store Rating</div>
                    <div className="mt-1 flex items-center justify-end gap-1.5">
                      <span className="text-2xl font-extrabold text-white">4.4</span>
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    </div>
                    <div className="mt-0.5 text-[11px] text-white/55">1.4K+ রেটিং</div>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-amber-400/20 bg-gradient-to-r from-amber-500/15 to-orange-600/10 p-4 text-center">
                  <div className="text-xs font-medium text-amber-200">
                    ১-১২ শ্রেণি · এডমিশন · স্কিলস · জব
                  </div>
                  <div className="mt-1 text-lg font-bold text-white">
                    হেল্পলাইন: 16910
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}