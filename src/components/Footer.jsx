import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Camera,
  Mail,
  MapPin,
  Phone,
  PlayCircle,
  Share2,
} from "lucide-react";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Courses", to: "/courses" },
  { label: "Services", to: "/services" },
  { label: "Internships", to: "/internships" },
  { label: "Placements", to: "/placements" },
  { label: "Contact", to: "/contact" },
];

const popularPrograms = [
  { label: "Digital Sales & Growth", to: "/courses" },
  { label: "Customer Handling & CRM", to: "/courses" },
  { label: "Telecalling & Telesales", to: "/courses" },
  { label: "Career & Placement Track", to: "/placements" },
];

const FOOTER_TAGLINES = [
  "Practical Skills & Career Growth",
  "Real Leads & Live Mentorship",
  "Internships & Placement Support",
];

function Footer() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [visibleWordCount, setVisibleWordCount] = useState(1);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const currentWords = FOOTER_TAGLINES[phraseIndex].split(" ");

  // Word-by-word typing automation with active newly typed word color highlight
  useEffect(() => {
    const totalWords = currentWords.length;

    const timer = setTimeout(
      () => {
        if (isPaused) {
          setIsPaused(false);
          setIsDeleting(true);
          return;
        }

        if (!isDeleting) {
          if (visibleWordCount < totalWords) {
            setVisibleWordCount((prev) => prev + 1);
          } else {
            setIsPaused(true);
          }
        } else if (visibleWordCount > 1) {
          setVisibleWordCount((prev) => prev - 1);
        } else {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % FOOTER_TAGLINES.length);
          setVisibleWordCount(1);
        }
      },
      isPaused ? 1200 : isDeleting ? 95 : 170
    );

    return () => clearTimeout(timer);
  }, [visibleWordCount, isDeleting, isPaused, phraseIndex, currentWords.length]);

  return (
    <footer className="relative overflow-hidden border-t border-[#FF7C8C]/35 bg-[#06132D] text-[#E9E8F8]/80">
      {/* Powder Blue & Warm Sunset Peach ambient glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-56 w-[560px] rounded-full opacity-25 blur-[105px]"
        style={{
          background:
            "linear-gradient(90deg, rgba(141,185,240,0.65) 0%, rgba(245,182,158,0.6) 55%, rgba(255,90,78,0.45) 100%)",
        }}
      />

      {/* MAIN FOOTER */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 py-12 md:px-10 lg:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* BRAND SECTION */}
          <div className="space-y-4 lg:col-span-4">
            <Link
              to="/"
              className="inline-flex origin-left scale-110 items-center text-[#F4F1EA] transition-transform duration-300 hover:scale-125 sm:scale-125"
            >
              <span className="inline-flex h-24 w-[176px] items-center sm:h-28">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 42 36"
                  className="h-10 w-11 shrink-0 text-[#FF665D]"
                  fill="none"
                >
                  <path
                    d="M4 7c7 0 7 6 14 6s7-6 14-6m-28 11c7 0 7 6 14 6s7-6 14-6m-28 11c7 0 7 6 14 6s7-6 14-6"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="4"
                  />
                </svg>
                <span className="ml-2 flex flex-col leading-none">
                  <span className="text-2xl font-black tracking-tight text-[#F4F1EA]">
                    Skill <span className="text-[#FF665D]">Up</span>
                  </span>
                  <span className="mt-1 text-[8px] font-semibold tracking-wide text-[#E9E8F8]/75">
                    Learn. Practice. Grow.
                  </span>
                </span>
              </span>
            </Link>

            <p className="min-h-[1.25rem] pt-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#FFB5AE]">
              {currentWords.slice(0, visibleWordCount).map((word, idx) => {
                const isActiveTypedWord =
                  !isDeleting && !isPaused && idx === visibleWordCount - 1;
                return (
                  <span
                    key={`${phraseIndex}-${idx}`}
                    className={`mr-1.5 inline-block transition-all duration-200 ${
                      isActiveTypedWord
                        ? "scale-105 text-[#FF665D]"
                        : "text-[#FFC09B]"
                    }`}
                  >
                    {word}
                  </span>
                );
              })}
              <span className="ml-0.5 inline-block animate-pulse text-[#FF665D]">
                |
              </span>
            </p>

            <p className="max-w-sm text-sm leading-7 text-[#E9E8F8]/75">
              Practical skills, real-world execution, aur career-focused
              training ke saath learners ko grow karne mein madad karta hai.
            </p>

            <div className="flex items-center gap-3 pt-1">
              {[
                {
                  icon: Camera,
                  url: "https://instagram.com",
                  label: "Instagram",
                },
                {
                  icon: Share2,
                  url: "https://facebook.com",
                  label: "Facebook",
                },
                {
                  icon: PlayCircle,
                  url: "https://youtube.com",
                  label: "YouTube",
                },
              ].map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FF7C8C]/35 bg-[#0B1C3A] text-[#F4F1EA] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#FF665D] hover:bg-[#FF665D] hover:text-[#06132D] hover:shadow-lg hover:shadow-[#FF665D]/25"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 text-sm font-extrabold uppercase tracking-wider text-[#F4F1EA]">
              Quick Links
            </h3>

            <ul className="space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-1 text-sm font-medium text-[#E9E8F8]/75 transition-all duration-200 hover:translate-x-1 hover:text-[#FFC09B]"
                  >
                    {item.label}
                    <ArrowUpRight
                      size={13}
                      className="text-[#FF806D] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* PROGRAMS */}
          <div className="lg:col-span-3">
            <h3 className="mb-5 text-sm font-extrabold uppercase tracking-wider text-[#F4F1EA]">
              Popular Programs
            </h3>

            <ul className="space-y-2.5">
              {popularPrograms.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-1 text-sm font-medium text-[#E9E8F8]/75 transition-all duration-200 hover:translate-x-1 hover:text-[#FFC09B]"
                  >
                    {item.label}
                    <ArrowUpRight
                      size={13}
                      className="text-[#FF806D] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div className="lg:col-span-3">
            <h3 className="mb-5 text-sm font-extrabold uppercase tracking-wider text-[#F4F1EA]">
              Get in Touch
            </h3>

            <div className="space-y-4 text-sm">
              <div className="group flex items-start gap-3 rounded-xl border border-transparent p-1.5 transition-all duration-200 hover:translate-x-0.5 hover:border-[#FF7C8C]/30 hover:bg-[#0B1C3A]">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FF665D]/15 text-[#FF806D] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#FF665D] group-hover:text-[#06132D]">
                  <Mail size={17} />
                </div>
                <div>
                  <p className="mb-0.5 text-xs font-semibold uppercase tracking-wide text-[#FFB5AE]">
                    Email Us
                  </p>
                  <a
                    href="mailto:support@skillup.in"
                    className="font-medium text-[#F4F1EA] transition-colors duration-200 hover:text-[#FFC09B]"
                  >
                    support@skillup.in
                  </a>
                </div>
              </div>

              <div className="group flex items-start gap-3 rounded-xl border border-transparent p-1.5 transition-all duration-200 hover:translate-x-0.5 hover:border-[#FF7C8C]/30 hover:bg-[#0B1C3A]">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FF665D]/15 text-[#FF806D] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#FF665D] group-hover:text-[#06132D]">
                  <Phone size={17} />
                </div>
                <div>
                  <p className="mb-0.5 text-xs font-semibold uppercase tracking-wide text-[#FFB5AE]">
                    Call Us
                  </p>
                  <a
                    href="tel:+919876543210"
                    className="font-medium text-[#F4F1EA] transition-colors duration-200 hover:text-[#FFC09B]"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="group flex items-start gap-3 rounded-xl border border-transparent p-1.5 transition-all duration-200 hover:translate-x-0.5 hover:border-[#FF7C8C]/30 hover:bg-[#0B1C3A]">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FF665D]/15 text-[#FF806D] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#FF665D] group-hover:text-[#06132D]">
                  <MapPin size={17} />
                </div>
                <div>
                  <p className="mb-0.5 text-xs font-semibold uppercase tracking-wide text-[#FFB5AE]">
                    Location
                  </p>
                  <span className="font-medium text-[#F4F1EA] transition-colors duration-200 group-hover:text-[#FFC09B]">
                    Delhi NCR, India
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FF7C8C]/25 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs leading-6 text-[#E9E8F8]/65">
            © {new Date().getFullYear()}{" "}
            <span className="font-bold text-[#F4F1EA]">Skill Up</span>. All
            rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium">
            <Link
              to="/about"
              className="text-[#E9E8F8]/75 transition-colors duration-200 hover:text-[#FF806D]"
            >
              Privacy Policy
            </Link>

            <Link
              to="/contact"
              className="text-[#E9E8F8]/75 transition-colors duration-200 hover:text-[#FF806D]"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;