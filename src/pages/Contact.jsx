import { useEffect, useState } from "react";
import {
  Briefcase,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Share2,
  Sparkles,
  Video,
} from "lucide-react";

const TYPING_PHRASES = [
  "Let's Stay Connected",
  "Talk With Our Support Team",
  "Start Your Career Journey",
];

const CONTACT_DETAILS = [
  {
    label: "Phone",
    value: "+91 98765 43210",
    href: "tel:+919876543210",
    icon: Phone,
  },
  {
    label: "Email",
    value: "info@skillup.in",
    href: "mailto:info@skillup.in",
    icon: Mail,
  },
  {
    label: "Office Address",
    value: "123 Business Park, New Delhi - 110001",
    href: "#map-location",
    icon: MapPin,
  },
];

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://linkedin.com", icon: Briefcase },
  { label: "YouTube", href: "https://youtube.com", icon: Video },
  { label: "Website", href: "/", icon: Globe },
  { label: "Share", href: "/follow-us", icon: Share2 },
];

function WaveBand({ reverse = false }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-12 w-full overflow-hidden bg-transparent"
    >
      <div
        className={`absolute inset-x-[-8%] top-1 h-10 rounded-full opacity-55 blur-md ${
          reverse ? "-rotate-2" : "rotate-2"
        }`}
        style={{
          background:
            "linear-gradient(90deg, rgba(141,185,240,0.45) 0%, rgba(245,182,158,0.85) 50%, rgba(255,90,78,0.65) 100%)",
        }}
      />
    </div>
  );
}

function Contact() {
  const [enquiry, setEnquiry] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [visibleWordCount, setVisibleWordCount] = useState(1);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const currentWords = TYPING_PHRASES[phraseIndex].split(" ");

  // Word-by-word typing animation with active newly typed word highlight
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
          setPhraseIndex((prev) => (prev + 1) % TYPING_PHRASES.length);
          setVisibleWordCount(1);
        }
      },
      isPaused ? 1200 : isDeleting ? 95 : 165
    );

    return () => clearTimeout(timer);
  }, [visibleWordCount, isDeleting, isPaused, phraseIndex, currentWords.length]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <main className="site-page min-h-screen overflow-hidden bg-[#141B2D] text-[#F4F1EA]" role="main">
      {/* 1. COMPACT GLOWING HERO BANNER */}
      <section className="group/hero relative isolate overflow-hidden bg-transparent px-5 pt-6 pb-10 transition-colors duration-300 hover:bg-[#1A2338]/40 md:px-10 md:pt-8 md:pb-12">
        <div
          className="pointer-events-none absolute -top-24 -left-24 -z-10 h-96 w-[500px] rounded-full opacity-35 blur-[110px]"
          style={{
            background:
              "radial-gradient(circle, #8DB9F0 0%, rgba(141,185,240,0) 72%)",
          }}
        />
        <div
          className="pointer-events-none absolute top-4 right-[6%] -z-10 h-96 w-[480px] rounded-full opacity-35 blur-[110px]"
          style={{
            background:
              "radial-gradient(circle, #F5B69E 0%, #FF5A4E 48%, rgba(255,90,78,0) 76%)",
          }}
        />

        <div className="relative mx-auto max-w-[1380px] overflow-hidden rounded-[32px] bg-transparent px-6 pt-7 pb-8 transition-all duration-300 hover:bg-[#1A2338]/90 hover:shadow-[0_20px_50px_rgba(0,0,0,0.45)] md:px-10 md:pt-8 md:pb-9">
          <div className="relative z-10 max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-transparent px-4 py-1 text-xs font-black tracking-wide text-[#F5B69E] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E9E8F8] hover:text-[#141B2D]">
              <Sparkles size={13} />
              Contact Us
            </span>

            <h1 className="min-h-[3.5rem] text-2xl font-black leading-tight tracking-tight text-[#F4F1EA] sm:min-h-[4.2rem] sm:text-4xl">
              {currentWords.slice(0, visibleWordCount).map((word, idx) => {
                const isActiveTypedWord =
                  !isDeleting && !isPaused && idx === visibleWordCount - 1;
                return (
                  <span
                    key={`${phraseIndex}-${idx}`}
                    className={`mr-2 inline-block transition-all duration-200 ${
                      isActiveTypedWord
                        ? "scale-105 text-[#FF5A4E]"
                        : "text-[#F4F1EA]"
                    }`}
                  >
                    {word}
                  </span>
                );
              })}
              <span className="inline-block animate-pulse font-black text-[#FF5A4E]">
                |
              </span>
            </h1>

            <p className="max-w-xl text-xs leading-6 text-[#E9E8F8]/80 sm:text-sm sm:leading-7">
              Have questions about courses, batches, or placement openings? Reach
              out to our team directly.
            </p>
          </div>
        </div>
      </section>

      <WaveBand />

      {/* 2. GET IN TOUCH + MESSAGE FORM */}
      <section className="bg-transparent px-5 pt-10 pb-20 transition-colors duration-300 hover:bg-[#1A2338]/30 md:px-10">
        <div className="mx-auto grid max-w-[1380px] gap-8 lg:grid-cols-12">
          {/* LEFT: GET IN TOUCH + LOCATION CARD */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-3xl bg-transparent p-6 transition-all duration-300 hover:bg-[#1A2338] hover:shadow-xl sm:p-8">
              <h2 className="text-2xl font-black text-[#F4F1EA] sm:text-3xl">
                Get in <span className="text-[#FF5A4E]">Touch</span>
              </h2>
              <p className="mt-1.5 text-xs text-[#8DB9F0] sm:text-sm">
                Connect with us by phone, email, or visit our office.
              </p>

              <div className="mt-6 space-y-3.5">
                {CONTACT_DETAILS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      className="group flex items-center gap-4 rounded-2xl bg-transparent p-4 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#26334D] hover:shadow-lg"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-transparent text-[#FF5A4E] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#FF5A4E] group-hover:text-[#141B2D]">
                        <Icon size={18} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#8DB9F0]">
                          {item.label}
                        </p>
                        <p className="truncate text-sm font-bold text-[#F4F1EA] transition-colors duration-200 group-hover:text-[#F5B69E]">
                          {item.value}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>

              {/* SOCIAL ROW */}
              <div className="mt-6 flex items-center gap-3 pt-5">
                {SOCIAL_LINKS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-transparent text-[#F4F1EA] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF5A4E] hover:text-[#141B2D]"
                    >
                      <Icon size={17} />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* LOCATION PREVIEW */}
            <div
              id="map-location"
              className="group overflow-hidden rounded-3xl bg-transparent transition-all duration-300 hover:bg-[#1A2338] hover:shadow-xl"
            >
              <div
                className="flex h-48 flex-col justify-between p-6"
                style={{
                  background:
                    "radial-gradient(circle at top right, rgba(245,182,158,0.22), transparent 55%), radial-gradient(circle at bottom left, rgba(141,185,240,0.22), transparent 60%)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-transparent px-3.5 py-1 text-xs font-black text-[#F4F1EA] transition-all duration-200 group-hover:bg-[#E9E8F8] group-hover:text-[#141B2D] group-hover:shadow-sm">
                    <MapPin size={13} className="text-[#FF5A4E]" />
                    New Delhi
                  </span>
                  <span className="text-xs font-extrabold text-[#F5B69E]">
                    Campus &amp; Hub
                  </span>
                </div>

                <div className="flex items-center gap-3.5 rounded-2xl bg-transparent p-4 transition-all duration-300 group-hover:bg-[#141B2D]/95 group-hover:shadow-md group-hover:backdrop-blur-xs">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF5A4E] text-[#141B2D]">
                    <MapPin size={17} />
                  </span>
                  <div>
                    <p className="text-xs font-extrabold text-[#F4F1EA] sm:text-sm">
                      123 Business Park, New Delhi - 110001
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#8DB9F0]">
                      Mon – Sat • 9:30 AM – 6:30 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: SEND MESSAGE FORM WITH BORDER */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-3xl border border-[#8DB9F0]/45 bg-transparent p-6 transition-all duration-300 hover:border-[#FF5A4E] hover:bg-[#1A2338] hover:shadow-2xl sm:p-8"
            >
              <div className="flex items-center gap-2.5 text-xl font-black text-[#F4F1EA] sm:text-2xl">
                <MessageSquare size={22} className="text-[#FF5A4E]" />
                Send a <span className="text-[#FF5A4E]">Message</span>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#E9E8F8]">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={enquiry.name}
                  onChange={(e) =>
                    setEnquiry({ ...enquiry, name: e.target.value })
                  }
                  placeholder="Your Name"
                  className="mt-1.5 w-full rounded-xl border border-[#8DB9F0]/35 bg-transparent px-4 py-2.5 text-sm text-[#F4F1EA] outline-none transition-all duration-200 placeholder:text-[#E9E8F8]/45 hover:border-[#F5B69E] hover:bg-[#26334D] focus:border-[#FF5A4E] focus:bg-[#141B2D] focus:ring-2 focus:ring-[#FF5A4E]/30"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#E9E8F8]">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={enquiry.email}
                  onChange={(e) =>
                    setEnquiry({ ...enquiry, email: e.target.value })
                  }
                  placeholder="Your Email"
                  className="mt-1.5 w-full rounded-xl border border-[#8DB9F0]/35 bg-transparent px-4 py-2.5 text-sm text-[#F4F1EA] outline-none transition-all duration-200 placeholder:text-[#E9E8F8]/45 hover:border-[#F5B69E] hover:bg-[#26334D] focus:border-[#FF5A4E] focus:bg-[#141B2D] focus:ring-2 focus:ring-[#FF5A4E]/30"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#E9E8F8]">
                  Your Message
                </label>
                <textarea
                  rows={5}
                  required
                  value={enquiry.message}
                  onChange={(e) =>
                    setEnquiry({ ...enquiry, message: e.target.value })
                  }
                  placeholder="Your Message"
                  className="mt-1.5 w-full rounded-xl border border-[#8DB9F0]/35 bg-transparent px-4 py-2.5 text-sm text-[#F4F1EA] outline-none transition-all duration-200 placeholder:text-[#E9E8F8]/45 hover:border-[#F5B69E] hover:bg-[#26334D] focus:border-[#FF5A4E] focus:bg-[#141B2D] focus:ring-2 focus:ring-[#FF5A4E]/30"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5A4E] py-3.5 text-sm font-extrabold text-[#141B2D] shadow-lg shadow-[#FF5A4E]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F5B69E]"
              >
                <Send size={16} />
                Send Message
              </button>

              {sent && (
                <p role="status" className="rounded-xl border border-[#FF5A4E]/45 bg-[#26334D] p-3.5 text-xs font-semibold text-[#F5B69E]">
                  Your message was not sent. This site has no contact service connected.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;