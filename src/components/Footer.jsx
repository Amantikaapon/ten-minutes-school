
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  GraduationCap,
} from "lucide-react";
import { Link } from "react-router";
import {
  FaFacebookF,
  FaYoutube,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
const classLinks = [
  { label: "HSC Batch", to: "/hsc-batch" },
  { label: "Class 11", to: "/class-11" },
  { label: "SSC Batch", to: "/ssc-batch" },
  { label: "Class 9", to: "/class-9" },
  { label: "Class 8", to: "/class-8" },
  { label: "Class 7", to: "/class-7" },
  { label: "Class 6", to: "/class-6" },
  { label: "Class 5", to: "/class-5" },
];

const exploreLinks = [
  { label: "English", to: "/english" },
  { label: "Store", to: "/store" },
  { label: "Skills", to: "/skills" },
  { label: "Free Courses", to: "/free-courses" },
  { label: "Book Store", to: "/book-store" },
];

const companyLinks = [
  { label: "About Us", to: "/about" },
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms of Service", to: "/terms" },
  { label: "Join as Instructor", to: "/careers" },
];

const socialLinks = [
  { label: "Facebook", icon: FaFacebookF, href: "https://facebook.com" },
  { label: "YouTube", icon: FaYoutube, href: "https://youtube.com" },
  { label: "Instagram", icon: FaInstagram, href: "https://instagram.com" },
  { label: "LinkedIn", icon: FaLinkedinIn, href: "https://linkedin.com" },
];

export default function Footer() {
  return (
    <footer className="relative mt-16 bg-white/85 backdrop-blur-xl border-t border-slate-200/80 overflow-hidden">
      {/* Subtle Pastel Accent Glows */}
      <div className="pointer-events-none absolute -top-24 left-1/4 w-72 h-72 rounded-full bg-[#bde0fe]/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 w-72 h-72 rounded-full bg-[#ffc8dd]/35 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200/80">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 group shrink-0">
              <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="inline-flex items-center gap-1.5 leading-none tracking-tight text-slate-900">
                <span className="text-2xl font-bold text-red-600">10</span>
                <span className="flex flex-col text-left">
                  <span className="text-xs font-light text-slate-900">Minute</span>
                  <span className="text-xs font-light text-slate-900">School</span>
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              Bangladesh&apos;s online learning platform for live classes,
              structured notes, model tests, and practical skill development.
            </p>

            <div className="space-y-2 text-sm text-slate-600 pt-1">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <span>16910 (10 AM - 8 PM)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <span>support@10minuteschool.com</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <span>Dhaka, Bangladesh</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              {socialLinks.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-600 hover:text-slate-900 hover:bg-linear-to-r hover:from-[#bde0fe]/50 hover:to-[#ffc8dd]/40 flex items-center justify-center transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Class 5-12 */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 mb-4">
              Class 5-12
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {classLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-slate-600 hover:text-slate-900 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore (Matches English, Store, Others) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {exploreLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-slate-600 hover:text-slate-900 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Quick Action */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 mb-4">
                Company
              </h3>
              <ul className="space-y-2.5 text-sm">
                {companyLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="text-slate-600 hover:text-slate-900 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-linear-to-r from-[#bde0fe]/35 via-[#cdb4db]/25 to-[#ffc8dd]/35 border border-white/80">
              <p className="text-xs font-semibold text-slate-900">
                Ready to start learning?
              </p>
              <p className="text-xs text-slate-600 mt-0.5 mb-3">
                Sign in to access your classes and notes.
              </p>
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1 transition-colors"
                >
                  Login
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/signup"
                  className="px-3.5 py-2 rounded-xl bg-white/90 hover:bg-white text-slate-800 border border-slate-200 text-xs font-semibold transition-colors"
                >
                  Sign up
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} 10 Minute School. All rights reserved.</p>
          <p>Built for ISD Project</p>
        </div>
      </div>
    </footer>
  );
}