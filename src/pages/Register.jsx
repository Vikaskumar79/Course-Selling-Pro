import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import BrandLogo from "../components/BrandLogo";
import DashboardPreviewLinks from "../components/DashboardPreviewLinks";

const TYPING_PHRASES = [
  "Practical Skills",
  "Placement Opportunities",
  "Job-Ready Courses",
  "Your Career Growth",
];

const REGISTER_BENEFITS = [
  {
    icon: GraduationCap,
    title: "Structured Skill Courses",
    desc: "Step-by-step video modules, practical drills, aur add-on tracks.",
  },
  {
    icon: Briefcase,
    title: "Career & Placement Support",
    desc: "Mock interviews, career guidance, aur verified openings ek hi jagah.",
  },
  {
    icon: Award,
    title: "Personal Learning Hub",
    desc: "Enrolled courses, profile, aur progress ko dashboard se track karein.",
  },
];

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [visibleWordCount, setVisibleWordCount] = useState(1);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const currentWords = TYPING_PHRASES[phraseIndex].split(" ");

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setNotice("");

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please fill all required fields, including password confirmation.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Use at least 8 characters for the password preview.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("The password and confirmation do not match.");
      return;
    }

    setIsSubmitting(true);
    setFormData((current) => ({ ...current, password: "", confirmPassword: "" }));
    await new Promise((resolve) => window.setTimeout(resolve, 250));
    setNotice(
      "Registration is unavailable because secure authentication is not configured. No account was created and no credentials were saved."
    );
    setIsSubmitting(false);
  };

  return (
    <main className="site-page relative isolate min-h-screen overflow-hidden bg-[#141B2D] px-5 pt-10 pb-16 text-[#F4F1EA] md:px-10 md:pt-12" role="main">
      <div
        className="pointer-events-none absolute -top-24 -left-24 -z-10 h-96 w-[520px] rounded-full opacity-35 blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, #8DB9F0 0%, rgba(141,185,240,0) 72%)",
        }}
      />
      <div
        className="pointer-events-none absolute top-16 right-[6%] -z-10 h-96 w-[480px] rounded-full opacity-35 blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, #F5B69E 0%, #FF5A4E 48%, rgba(255,90,78,0) 76%)",
        }}
      />

      <p role="alert" className="mx-auto mb-6 max-w-[1380px] rounded-2xl border border-[#F5B69E]/45 bg-[#1A2338] px-4 py-3 text-sm font-semibold text-[#F5B69E]">
        Account creation is unavailable until secure authentication is configured. Do not enter real credentials; nothing will be saved here.
      </p>
      <DashboardPreviewLinks />

      <div className="mx-auto grid max-w-[1380px] items-start gap-8 lg:grid-cols-12">
        {/* LEFT BRAND & HIGHLIGHTS PANEL */}
        <div className="space-y-5 lg:col-span-6">
          <Link
            to="/"
            className="inline-flex origin-left scale-110 items-center text-[#F4F1EA] transition-transform duration-300 hover:scale-125 sm:scale-125"
          >
            <BrandLogo />
          </Link>

          <div className="group/hero pt-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-transparent px-4 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#F5B69E] transition-colors duration-300 group-hover/hero:bg-[#E9E8F8] group-hover/hero:text-[#141B2D] hover:bg-[#FF5A4E] hover:text-[#141B2D]">
              <Sparkles size={13} />
              Create Account
            </span>

            <h1 className="mt-3 min-h-[4.8rem] text-3xl font-black leading-tight text-[#F4F1EA] sm:min-h-[5.6rem] sm:text-4xl md:text-5xl">
              <span className="block text-[#F4F1EA]">Start Building</span>
              {currentWords.slice(0, visibleWordCount).map((word, idx) => {
                const isActiveTypedWord =
                  !isDeleting && !isPaused && idx === visibleWordCount - 1;
                return (
                  <span
                    key={`${phraseIndex}-${idx}`}
                    className={`mr-2 inline-block transition-all duration-200 ${
                      isActiveTypedWord
                        ? "scale-105 text-[#FF5A4E]"
                        : "text-[#F5B69E]"
                    }`}
                  >
                    {word}
                  </span>
                );
              })}
              <span className="ml-0.5 inline-block animate-pulse text-[#FF5A4E]">
                |
              </span>
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-7 text-[#E9E8F8]/80">
              Apna account banayein aur practical courses, live sessions, aur
              career &amp; placement opportunities unlock karein.
            </p>
          </div>

          <div className="space-y-3">
            {REGISTER_BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group flex items-start gap-3.5 rounded-2xl bg-transparent p-4 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#26334D] hover:shadow-md"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-transparent text-[#FF5A4E] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#FF5A4E] group-hover:text-[#141B2D]">
                    <Icon size={18} />
                  </div>
                  <div>
                    <h2 className="text-sm font-extrabold text-[#F4F1EA] transition-colors duration-200 group-hover:text-[#F5B69E]">
                      {item.title}
                    </h2>
                    <p className="mt-0.5 text-xs leading-5 text-[#E9E8F8]/75">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-3.5">
            {[
              { value: "Demo", label: "Learner records" },
              { value: "Demo", label: "Placement updates" },
              { value: "Preview", label: "Hiring partners" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="group rounded-2xl bg-transparent p-3.5 text-center transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#26334D] hover:shadow-sm"
              >
                <p className="text-lg font-black text-[#F4F1EA] transition-colors duration-200 group-hover:text-[#FF5A4E] sm:text-xl">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#8DB9F0]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-[#E9E8F8]/55">
            Illustrative labels only — not platform statistics or service availability.
          </p>

          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-[#E9E8F8]/80">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-[#FF5A4E]" />
              No account data saved
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-[#FF5A4E]" />
              No server account is created
            </span>
          </div>
        </div>

        {/* RIGHT SIGNUP CARD WITH BORDER */}
        <div className="lg:col-span-6">
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-3xl border border-[#8DB9F0]/45 bg-transparent p-6 transition-all duration-300 hover:border-[#FF5A4E] hover:bg-[#1A2338] hover:shadow-2xl sm:p-8"
          >
            <div>
              <h2 className="text-2xl font-black text-[#F4F1EA] sm:text-3xl">
                Create <span className="text-[#FF5A4E]">Account</span>
              </h2>
              <p className="mt-1 text-xs text-[#8DB9F0]">
                No account or profile can be created until a server-backed registration service is connected.
              </p>
            </div>

            {error && (
              <p role="alert" className="rounded-xl border border-[#FF5A4E]/50 bg-[#FF5A4E]/15 px-3.5 py-2.5 text-xs font-semibold text-[#F5B69E]">
                {error}
              </p>
            )}

            {isSubmitting && (
              <p role="status" aria-live="polite" className="rounded-xl border border-[#8DB9F0]/45 bg-[#8DB9F0]/15 px-3.5 py-2.5 text-xs font-semibold text-[#8DB9F0]">
                Validating this form preview… No server request is made.
              </p>
            )}

            {notice && (
              <p role="status" className="rounded-xl border border-[#8DB9F0]/45 bg-[#8DB9F0]/15 px-3.5 py-2.5 text-xs font-semibold text-[#8DB9F0]">
                {notice}
              </p>
            )}

            <div>
              <label htmlFor="register-name" className="block text-xs font-bold text-[#E9E8F8]">
                Full Name
              </label>
              <div className="relative mt-1.5">
                <User
                  size={16}
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#8DB9F0]"
                />
                <input
                  id="register-name"
                  type="tel"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-[#8DB9F0]/35 bg-transparent py-2.5 pr-3.5 pl-10 text-sm text-[#F4F1EA] outline-none transition-all duration-200 placeholder:text-[#E9E8F8]/45 hover:border-[#F5B69E] hover:bg-[#26334D] focus:border-[#FF5A4E] focus:bg-[#141B2D] focus:ring-2 focus:ring-[#FF5A4E]/25"
                />
              </div>
            </div>

            <div>
              <label htmlFor="register-phone" className="block text-xs font-bold text-[#E9E8F8]">
                Mobile Number
              </label>
              <div className="relative mt-1.5">
                <Phone
                  size={16}
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#8DB9F0]"
                />
                <input
                  id="register-phone"
                  type="text"
                  inputMode="tel"
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full rounded-xl border border-[#8DB9F0]/35 bg-transparent py-2.5 pr-3.5 pl-10 text-sm text-[#F4F1EA] outline-none transition-all duration-200 placeholder:text-[#E9E8F8]/45 hover:border-[#F5B69E] hover:bg-[#26334D] focus:border-[#FF5A4E] focus:bg-[#141B2D] focus:ring-2 focus:ring-[#FF5A4E]/25"
                />
              </div>
            </div>

            <div>
              <label htmlFor="register-email" className="block text-xs font-bold text-[#E9E8F8]">
                Email Address
              </label>
              <div className="relative mt-1.5">
                <Mail
                  size={16}
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#8DB9F0]"
                />
                <input
                  id="register-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#8DB9F0]/35 bg-transparent py-2.5 pr-3.5 pl-10 text-sm text-[#F4F1EA] outline-none transition-all duration-200 placeholder:text-[#E9E8F8]/45 hover:border-[#F5B69E] hover:bg-[#26334D] focus:border-[#FF5A4E] focus:bg-[#141B2D] focus:ring-2 focus:ring-[#FF5A4E]/25"
                />
              </div>
            </div>

            <div>
              <label htmlFor="register-password" className="block text-xs font-bold text-[#E9E8F8]">
                Password
              </label>
              <div className="relative mt-1.5">
                <Lock
                  size={16}
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#8DB9F0]"
                />
                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  minLength={8}
                  required
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  placeholder="At least 8 characters"
                  className="w-full rounded-xl border border-[#8DB9F0]/35 bg-transparent py-2.5 pr-10 pl-10 text-sm text-[#F4F1EA] outline-none transition-all duration-200 placeholder:text-[#E9E8F8]/45 hover:border-[#F5B69E] hover:bg-[#26334D] focus:border-[#FF5A4E] focus:bg-[#141B2D] focus:ring-2 focus:ring-[#FF5A4E]/25"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="absolute top-1/2 right-3.5 -translate-y-1/2 text-[#8DB9F0] transition-colors hover:text-[#FF5A4E]"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="register-confirm-password" className="block text-xs font-bold text-[#E9E8F8]">
                Confirm Password
              </label>
              <div className="relative mt-1.5">
                <Lock
                  size={16}
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#8DB9F0]"
                />
                <input
                  id="register-confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({ ...formData, confirmPassword: e.target.value })
                  }
                  placeholder="Enter the same password again"
                  className="w-full rounded-xl border border-[#8DB9F0]/35 bg-transparent py-2.5 pr-10 pl-10 text-sm text-[#F4F1EA] outline-none transition-all duration-200 placeholder:text-[#E9E8F8]/45 hover:border-[#F5B69E] hover:bg-[#26334D] focus:border-[#FF5A4E] focus:bg-[#141B2D] focus:ring-2 focus:ring-[#FF5A4E]/25"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={showConfirmPassword ? "Hide password confirmation" : "Show password confirmation"}
                  aria-pressed={showConfirmPassword}
                  className="absolute top-1/2 right-3.5 -translate-y-1/2 text-[#8DB9F0] transition-colors hover:text-[#FF5A4E]"
                >
                  {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="group mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5A4E] py-3.5 text-sm font-extrabold text-[#141B2D] shadow-lg shadow-[#FF5A4E]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F5B69E] disabled:cursor-wait disabled:opacity-70"
            >
              {isSubmitting ? "Validating preview…" : "Create Account"}
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            <p className="text-center text-xs font-medium text-[#E9E8F8]/75">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-[#F5B69E] transition-colors hover:text-[#FF5A4E] hover:underline"
              >
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}

export default Register;