import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router";
import {
  FaFacebookF,
  FaYoutube,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import WebLogoIcon from "../assets/app_logo.png";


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
    <footer className="relative w-full overflow-hidden border-t border-white/10 bg-[#070709] text-white">
      {/* Subtle Ambient Glow matching previous sections */}
      <div className="pointer-events-none absolute -top-28 left-1/2 h-[340px] w-[880px] -translate-x-1/2 rounded-full bg-orange-600/15 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-14 pb-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-4">
            <Link to="/" className="inline-flex  items-center gap-1 group shrink-0">
                  <div className="w-12 h-12 rounded-xl p-1 flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform">
                    <img
                      src={WebLogoIcon}
                      alt="10 Minute School Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
            
                  <div className="inline-flex items-center gap-1 leading-none tracking-tight text-slate-900">
                    <span className="text-3xl font-medium text-red-600">10</span>
            
                    <span className="flex flex-col text-left">
                      <span className="text-md font-thin text-white">Minute</span>
                      <span className="text-md font-thin text-white">School</span>
                    </span>
                  </div>
                </Link>

            <p className="max-w-sm text-sm leading-relaxed text-white/65">
              Bangladesh&apos;s online learning platform for live classes,
              structured notes, model tests, and practical skill development.
            </p>

            <div className="space-y-2 pt-1 text-sm text-white/70">
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                <span>16910 (10 AM - 8 PM)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                <span>support@10minuteschool.com</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-amber-400" />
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
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#121114]/90 text-white/70 transition-all hover:border-amber-400/40 hover:bg-amber-500/15 hover:text-amber-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Class 5-12 */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-amber-300">
              Class 5-12
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {classLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-white/65 transition-colors hover:text-amber-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-amber-300">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {exploreLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-white/65 transition-colors hover:text-amber-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Quick Action */}
          <div className="space-y-5 lg:col-span-3">
            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-amber-300">
                Company
              </h3>
              <ul className="space-y-2.5 text-sm">
                {companyLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="text-white/65 transition-colors hover:text-amber-300"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-amber-400/20 bg-gradient-to-br from-[#1d0906] via-[#151113] to-[#121114] p-4 shadow-lg">
              <p className="text-xs font-semibold text-white">
                Ready to start learning?
              </p>
              <p className="mt-0.5 mb-3 text-xs text-white/65">
                Sign in to access your classes and notes.
              </p>
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-neutral-950 transition-colors hover:bg-amber-50"
                >
                  Login
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/signup"
                  className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-amber-400/40 hover:bg-white/15"
                >
                  Sign up
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-center justify-between gap-3 pt-6 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} 10 Minute School. All rights reserved.</p>
          <p>Built for ISD Project</p>
        </div>
      </div>
    </footer>
  );
}