import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, PhoneCall, MessageCircle } from 'lucide-react';

const faqs = [
  {
    question: 'অনলাইন ব্যাচে কীভাবে ভর্তি হবো?',
    answer:
      'পছন্দের ক্লাস বা কোর্স সিলেক্ট করে "ফ্রি ক্লাস" অথবা "ভর্তি হোন" বাটনে ক্লিক করুন। এরপর আপনার মোবাইল নম্বর দিয়ে লগইন করে বিকাশ, নগদ, রকেট অথবা যেকোনো কার্ডের মাধ্যমে সহজেই পেমেন্ট সম্পন্ন করতে পারবেন।',
  },
  {
    question: 'ক্লাস মিস করলে কি পরে দেখার সুযোগ থাকবে?',
    answer:
      'হ্যাঁ! প্রতিটি লাইভ ক্লাস শেষ হওয়ার পরপরই রেকর্ডেড ভিডিও ও লেকচার শিট অ্যাপে যুক্ত হয়ে যায়। তাই কোনো কারণে লাইভ ক্লাস মিস করলে যেকোনো সময় নিজের সুবিধামতো দেখে নিতে পারবেন।',
  },
  {
    question: 'প্রিন্টেড মাস্টারবুক কীভাবে হাতে পাবো?',
    answer:
      'অনলাইন ব্যাচে ভর্তির সময় ঠিকানা প্রদান করলে কুরিয়ারের মাধ্যমে সারা বাংলাদেশের যেকোনো প্রান্তে আপনার বাসায় প্রিন্টেড মাস্টারবুক পৌঁছে দেওয়া হবে। প্রতিটি বইয়ের সাথেই কঠিন টপিকের QR ভিডিও লেকচার যুক্ত থাকে।',
  },
  {
    question: 'ক্লাসের বাইরে কোনো প্রশ্ন বা কনফিউশন থাকলে কীভাবে সমাধান পাবো?',
    answer:
      'যেকোনো সময় TenTen AI-তে আপনার প্রশ্ন লিখে বা ছবি তুলে তাৎক্ষণিক সমাধান নিতে পারবেন। পাশাপাশি প্রতিটি ক্লাসে টিচারের সাথে লাইভ ডিসকাশন এবং নিয়মিত HW ফিডব্যাক সেশন থাকে।',
  },
  {
    question: 'অফলাইন ইংলিশ ও ম্যাথ সেন্টারগুলো কোথায় অবস্থিত?',
    answer:
      'বর্তমানে ঢাকার ৬টি স্থানে আমাদের অফলাইন সেন্টার চালু রয়েছে: উত্তরা, মিরপুর, পান্থপথ, মগবাজার, মোহাম্মদপুর এবং বনশ্রী। যেকোনো সেন্টারে সরাসরি এসে ফ্রি ডেমো ক্লাস করার সুযোগ আছে।',
  },
  {
    question: 'অভিভাবক কি সন্তানের পড়াশোনার অগ্রগতি দেখতে পারবেন?',
    answer:
      'অবশ্যই। প্রতিটি অধ্যায়ের পরীক্ষা, কুইজ ও উপস্থিতির ভিত্তিতে নিয়মিত প্রগ্রেস রিপোর্ট তৈরি হয়, যা সরাসরি অভিভাবকের মোবাইল নম্বরে ও অ্যাপের প্যারেন্টস ড্যাশবোর্ডে পাঠানো হয়।',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      className="relative w-full overflow-hidden bg-[#070709] py-20 text-white"
      style={{ fontFamily: "'Hind Siliguri', sans-serif" }}
    >
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute -bottom-24 left-1/2 h-[380px] w-[860px] -translate-x-1/2 rounded-full bg-orange-600/15 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-1.5 text-xs font-medium text-amber-300 backdrop-blur-md sm:text-sm">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>সাধারণ জিজ্ঞাসা</span>
          </div>

          <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
            প্রায়ই জিজ্ঞাসিত{' '}
            <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-red-400 bg-clip-text text-transparent">
              প্রশ্নসমূহ
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/65 sm:text-base">
            ভর্তি, লাইভ ক্লাস, মাস্টারবুক বা অফলাইন সেন্টার সম্পর্কে আপনার যেকোনো প্রশ্নের উত্তর এখানে পাবেন।
          </p>
        </motion.div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                  isOpen
                    ? 'border-amber-400/40 bg-white/[0.08] shadow-[0_10px_30px_rgba(245,158,11,0.1)]'
                    : 'border-white/10 bg-[#121114]/90 hover:border-white/25'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span
                    className={`text-base font-bold leading-snug sm:text-lg ${
                      isOpen ? 'text-amber-300' : 'text-white'
                    }`}
                  >
                    {faq.question}
                  </span>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? 'rotate-180 border-amber-400/50 bg-amber-500/20 text-amber-300'
                        : 'border-white/15 bg-white/5 text-white/70'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-white/10 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-white/75 sm:px-6 sm:text-base">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Support Callout */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/12 bg-gradient-to-r from-[#1d0906] via-[#151113] to-[#121114] p-6 text-center sm:flex-row sm:text-left"
        >
          <div>
            <h3 className="text-lg font-bold text-white">
              আরও কোনো প্রশ্ন আছে?
            </h3>
            <p className="mt-0.5 text-xs text-white/65 sm:text-sm">
              সকাল ৮টা থেকে রাত ১১টা পর্যন্ত আমাদের সাপোর্ট টিম আপনার সাথে আছে।
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="tel:16910"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-neutral-950 transition hover:bg-amber-50"
            >
              <PhoneCall className="h-4 w-4 text-orange-600" />
              <span>কল করুন (16910)</span>
            </a>

            <a
              href="#support"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-amber-400/50 hover:bg-white/15"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              <span>লাইভ চ্যাট</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}