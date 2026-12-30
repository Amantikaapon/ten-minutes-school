import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Sparkles, PlayCircle, MessageCircle } from 'lucide-react';

const academicCourses = [
  { title: 'HSC 27', subtitle: 'বিজ্ঞান, মানবিক ও বাণিজ্য' },
  { title: 'HSC 28', subtitle: 'ফাউন্ডেশন ব্যাচ' },
  { title: 'SSC 27', subtitle: 'সম্পূর্ণ সিলেবাস' },
  { title: 'SSC 28', subtitle: '১০ম শ্রেণি' },
  { title: 'SSC 29', subtitle: '৯ম শ্রেণি' },
  { title: '৮ম শ্রেণি', subtitle: 'একাডেমিক প্রোগ্রাম' },
  { title: '৭ম শ্রেণি', subtitle: 'একাডেমিক প্রোগ্রাম' },
  { title: '৬ষ্ঠ শ্রেণি', subtitle: 'একাডেমিক প্রোগ্রাম' },
  { title: '৫ম শ্রেণি', subtitle: 'প্রাথমিক প্রস্তুতি' },
];

const skillPrograms = [
  { title: 'Kids', subtitle: 'KG - Class 5' },
  { title: 'Junior', subtitle: 'Class 6 - 10' },
  { title: 'Senior', subtitle: 'Spoken, IELTS & Study Abroad' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen w-full overflow-hidden bg-[#120402] text-white selection:bg-amber-500/30"
      style={{ fontFamily: "'Hind Siliguri', sans-serif" }}
    >
      {/* Background Ambient Glow & Horizon Arc */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Top subtle radial warmth */}
        <div className="absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-orange-600/20 blur-[120px]" />

        {/* Glowing Sunset Horizon Curve */}
        <div className="absolute bottom-[-18%] left-1/2 h-[650px] w-[160%] -translate-x-1/2 rounded-[100%] border-t-2 border-amber-400/50 bg-[radial-gradient(ellipse_at_top,_rgba(255,140,0,0.45)_0%,_rgba(180,35,0,0.35)_45%,_rgba(18,4,2,0)_75%)] shadow-[0_-20px_100px_rgba(249,115,22,0.4)]" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-20 sm:px-6 lg:px-8">
        {/* Hero Headline */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-medium text-amber-300 backdrop-blur-md sm:text-sm">
            <Sparkles className="h-3.5 w-3.5" />
            <span>নতুন শিক্ষাবর্ষের ভর্তি চলছে</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            সেরার শুরু{' '}
            <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-amber-200 bg-clip-text text-transparent">
              এখানেই!
            </span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-orange-100/80 sm:text-base md:text-lg">
            পড়াশোনা থেকে দক্ষতা অর্জন, এক অ্যাপেই পাবে সব!
          </p>
        </motion.div>

        {/* Two Main Glassmorphism Feature Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* LEFT CARD: Online Academic System */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col justify-between rounded-3xl border border-white/15 bg-black/45 p-6 shadow-2xl backdrop-blur-xl sm:p-7"
          >
            <div>
              {/* Card Header */}
              <div className="mb-6 flex items-start justify-between gap-4">
                <h2 className="text-xl font-bold leading-snug sm:text-2xl">
                  <span className="text-amber-400">অনলাইনে</span> সারাবছর <br />
                  বুঝে পড়ার সিস্টেম
                </h2>
                <button className="group flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-white transition hover:border-amber-400/60 hover:bg-amber-500/20 sm:text-sm">
                  <PlayCircle className="h-4 w-4 text-amber-300 transition group-hover:scale-110" />
                  <span>ফ্রি ক্লাস</span>
                </button>
              </div>

              {/* 3x3 Course Grid */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-2 gap-3 sm:grid-cols-3"
              >
                {academicCourses.map((course, idx) => (
                  <motion.a
                    key={idx}
                    href={`#${course.title.toLowerCase().replace(/\s+/g, '-')}`}
                    variants={itemVariants}
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="group flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.06] p-3.5 transition-colors hover:border-amber-400/50 hover:bg-white/[0.12]"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-sm font-semibold text-white sm:text-base">
                        {course.title}
                      </span>
                      <ArrowRight className="h-4 w-4 text-white/50 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-amber-400" />
                    </div>
                    <span className="mt-1 text-[11px] text-white/60 sm:text-xs">
                      {course.subtitle}
                    </span>
                  </motion.a>
                ))}
              </motion.div>
            </div>

            {/* Footer Note */}
            <div className="mt-6 border-t border-white/10 pt-4 text-center text-xs text-orange-100/75 sm:text-sm">
              মনোযোগ বাড়বে, কনফিউশন কাটবে, পরীক্ষায় পারবে
            </div>
          </motion.div>

          {/* RIGHT CARD: Offline & Online English/Math */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col justify-between rounded-3xl border border-white/15 bg-black/45 p-6 shadow-2xl backdrop-blur-xl sm:p-7"
          >
            <div>
              {/* Card Header */}
              <div className="mb-6 flex items-start justify-between gap-4">
                <h2 className="text-xl font-bold leading-snug sm:text-2xl">
                  <span className="text-amber-400">অফলাইনে</span> স্পোকেন ইংলিশ <br />
                  ও গণিত শেখা
                </h2>
                <button className="group flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-white transition hover:border-amber-400/60 hover:bg-amber-500/20 sm:text-sm">
                  <PlayCircle className="h-4 w-4 text-amber-300 transition group-hover:scale-110" />
                  <span>ফ্রি ক্লাস</span>
                </button>
              </div>

              {/* Kids / Junior / Senior Grid */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 gap-3 sm:grid-cols-3"
              >
                {skillPrograms.map((item, idx) => (
                  <motion.a
                    key={idx}
                    href={`#${item.title.toLowerCase()}`}
                    variants={itemVariants}
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="group flex min-h-[104px] flex-col justify-between rounded-xl border border-white/10 bg-white/[0.06] p-4 transition-colors hover:border-amber-400/50 hover:bg-white/[0.12]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-white">{item.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-white/65">
                          {item.subtitle}
                        </p>
                      </div>
                      <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-white/50 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-amber-400" />
                    </div>
                  </motion.a>
                ))}
              </motion.div>

              {/* Wide Banner Card */}
              <motion.a
                href="#online-english"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.99 }}
                className="group mt-3 flex items-center justify-between rounded-xl border border-amber-400/20 bg-gradient-to-r from-amber-500/15 via-white/[0.06] to-white/[0.04] p-4 transition-colors hover:border-amber-400/50 hover:bg-amber-500/20"
              >
                <div>
                  <h3 className="text-base font-semibold text-white">
                    অনলাইন ইংলিশ কোর্স
                  </h3>
                  <p className="text-xs text-white/70 sm:text-sm">
                    ঘরে বসে লাইভ Spoken English ও IELTS প্রস্তুতি
                  </p>
                </div>
                <ArrowRight className="h-5 w-5 text-amber-300 transition-transform duration-200 group-hover:translate-x-1.5" />
              </motion.a>
            </div>

            {/* Branch Locations */}
            <div className="mt-6 flex items-center justify-center gap-2 border-t border-white/10 pt-4 text-center text-xs text-orange-100/75 sm:text-sm">
              <MapPin className="h-4 w-4 shrink-0 text-amber-400" />
              <span>
                ঢাকার ৬টি সেন্টার: উত্তরা · মিরপুর · পান্থপথ · মগবাজার · মোহাম্মদপুর · বনশ্রী
              </span>
            </div>
          </motion.div>
        </div>

        {/* Bottom Subtle Teaser */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-amber-200/70">
            শিক্ষার্থীদের সাফল্যই আমাদের অনুপ্রেরণা
          </p>
        </motion.div>
      </div>

      {/* Floating WhatsApp / Support Button */}
      <motion.a
        href="#support"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Live Support"
        className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-400"
      >
        <MessageCircle className="h-6 w-6" />
      </motion.a>
    </section>
  );
}