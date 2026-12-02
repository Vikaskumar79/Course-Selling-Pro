import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  KeyRound,
  Lock,
  Mail,
  Sparkles,
} from "lucide-react";
import BrandLogo from "../components/BrandLogo";
import DashboardPreviewLinks from "../components/DashboardPreviewLinks";

const TYPING_PHRASES = [
  "Your Learning Hub",
  "Active Courses",
  "Placement Updates",
  "Career Progress",
];

const LOGIN_HIGHLIGHTS = [
  {
    icon: GraduationCap,
    title: "Resume Your Courses",
    desc: "Apne enrolled modules, PDFs, aur add-on tracks yahin se continue karein.",
  },
  {
    icon: Briefcase,
    title: "Track Applications",
    desc: "Career & placement openings ke status ek dashboard mein dekhein.",
  },
  {
    icon: Award,
    title: "Personal Dashboard",
    desc: "Profile, learning milestones, aur upcoming sessions ka quick access.",
  },
];

function Login() {
  const location = useLocation();
  const prefilledEmail = location.state?.email || "";

  const [formData, setFormData] = useState({
    email: prefilledEmail,
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notice, setNotice] = useState(
    location.state?.authUnavailable
      ? "Dashboard access is unavailable until secure authentication is configured. No local session is accepted."
      : ""
  );

  const [isForgotMode, setIsForgotMode] = useState(false);
  const [recoveryEmail, setRecoveryEmail] = useState(prefilledEmail);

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

    const trimmedEmail = formData.email.trim().toLowerCase();

    if (!trimmedEmail || !formData.password) {
      setError("Please enter both email and password.");
      return;
    }

    setIsSubmitting(true);
    setFormData((current) => ({ ...current, password: "" }));
    await new Promise((resolve) => window.setTimeout(resolve, 250));
    setNotice(
      "Sign-in is unavailable because secure authentication is not configured. Nothing was authenticated or saved."
    );
    setIsSubmitting(false);
  };

  const handleRecoverySubmit = (event) => {
    event.preventDefault();
    setError("");
    setNotice(
      "Password recovery is unavailable because no recovery service is connected. No reset request was sent."
    );
  };

  const openForgotPassword = () => {
    setError("");
    setNotice("");
    setIsForgotMode(true);
  };

  return (
    <main className="site-page relative isolate min-h-screen overflow-hidden bg-[#141B2D] px-5 pt-10 pb-16 text-[#F4F1EA] md:px-10 md:pt-12" role="main">
      {/* Ambient Powder Blue & Warm Sunset Peach glows */}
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
        Sign-in and password recovery are unavailable until a secure authentication service is configured. Do not enter real credentials.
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
              Welcome Back
            </span>

            <h1 className="mt-3 min-h-[4.8rem] text-3xl font-black leading-tight text-[#F4F1EA] sm:min-h-[5.6rem] sm:text-4xl md:text-5xl">
              <span className="block text-[#F4F1EA]">Sign In to</span>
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
              Account access, course records, and placement updates require a
              secure server-backed service. The previews above show fictional
              content only and do not authenticate a user.
            </p>
          </div>

          {/* FEATURE CARDS */}
          <div className="space-y-3">
            {LOGIN_HIGHLIGHTS.map((item) => {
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

          {/* QUICK STATS */}
          <div className="grid grid-cols-3 gap-3.5">
            {[
              { value: "Demo", label: "Learner records" },
              { value: "Demo", label: "Placement updates" },
              { value: "Preview", label: "Portal access" },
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
              No local authentication
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-[#FF5A4E]" />
              No credentials stored
            </span>
          </div>
        </div>

        {/* RIGHT LOGIN / FORGOT PASSWORD CARD WITH BORDER */}
        <div className="lg:col-span-6">
          {!isForgotMode ? (
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-3xl border border-[#8DB9F0]/45 bg-transparent p-6 transition-all duration-300 hover:border-[#FF5A4E] hover:bg-[#1A2338] hover:shadow-2xl sm:p-8"
            >
              <div>
                <h2 className="text-2xl font-black text-[#F4F1EA] sm:text-3xl">
                  Sign In to <span className="text-[#FF5A4E]">Account</span>
                </h2>
                <p className="mt-1 text-xs text-[#8DB9F0]">
                  Authentication is not configured. Submitting this form will
                  not sign you in or save your credentials.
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
                <label htmlFor="login-email" className="block text-xs font-bold text-[#E9E8F8]">
                  Email Address
                </label>
                <div className="relative mt-1.5">
                  <Mail
                    size={16}
                    className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#8DB9F0]"
                  />
                  <input
                    id="login-email"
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
                <div className="flex items-center justify-between">
                  <label htmlFor="login-password" className="block text-xs font-bold text-[#E9E8F8]">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={openForgotPassword}
                    className="text-[11px] font-bold text-[#F5B69E] transition-colors hover:text-[#FF5A4E] hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative mt-1.5">
                  <Lock
                    size={16}
                    className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#8DB9F0]"
                  />
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                    placeholder="Enter your password"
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

              <button
                type="submit"
                disabled={isSubmitting}
                className="group mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5A4E] py-3.5 text-sm font-extrabold text-[#141B2D] shadow-lg shadow-[#FF5A4E]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F5B69E] disabled:cursor-wait disabled:opacity-70"
              >
                {isSubmitting ? "Validating preview…" : "Continue"}
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>

              <p className="text-center text-xs font-medium text-[#E9E8F8]/75">
                Don&apos;t have an account?{" "}
                <Link
                  to="/register"
                  className="font-bold text-[#F5B69E] transition-colors hover:text-[#FF5A4E] hover:underline"
                >
                  Create Account
                </Link>
              </p>
            </form>
          ) : (
            <form onSubmit={handleRecoverySubmit} className="space-y-4 rounded-3xl border border-[#8DB9F0]/45 bg-transparent p-6 transition-all duration-300 hover:border-[#FF5A4E] hover:bg-[#1A2338] hover:shadow-2xl sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-transparent px-3 py-1 text-[11px] font-black uppercase tracking-wider text-[#F5B69E] transition-colors hover:bg-[#E9E8F8] hover:text-[#141B2D]">
                    <KeyRound size={12} className="text-[#FF5A4E]" />
                    Password Recovery
                  </span>
                  <h2 className="mt-2 text-2xl font-black text-[#F4F1EA] sm:text-3xl">
                    Reset <span className="text-[#FF5A4E]">Password</span>
                  </h2>
                  <p className="mt-1 text-xs text-[#8DB9F0]">
                    Password recovery requires a secure backend service.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setError("");
                    setNotice("");
                    setIsForgotMode(false);
                  }}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#8DB9F0]/35 bg-transparent px-3.5 py-2 text-xs font-bold text-[#F4F1EA] transition-all duration-200 hover:border-[#FF5A4E] hover:bg-[#FF5A4E] hover:text-[#141B2D]"
                >
                  <ArrowLeft size={14} />
                  Back to Sign In
                </button>
              </div>

              {notice && (
                <p role="status" className="rounded-xl border border-[#8DB9F0]/45 bg-[#8DB9F0]/15 px-3.5 py-2.5 text-xs font-semibold text-[#8DB9F0]">
                  {notice}
                </p>
              )}

              <div>
                <label htmlFor="recovery-email" className="block text-xs font-bold text-[#E9E8F8]">
                  Email Address
                </label>
                <input
                  id="recovery-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={recoveryEmail}
                  onChange={(event) => setRecoveryEmail(event.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-xl border border-[#8DB9F0]/35 bg-transparent px-3.5 py-2.5 text-sm text-[#F4F1EA] outline-none focus:border-[#FF5A4E] focus:ring-2 focus:ring-[#FF5A4E]/25"
                />
              </div>
              <button type="submit" className="w-full rounded-xl bg-[#FF5A4E] py-3 text-sm font-extrabold text-[#141B2D] transition hover:bg-[#F5B69E]">
                Check recovery preview
              </button>

              <p className="text-center text-xs font-medium text-[#E9E8F8]/75">
                Need extra support?{" "}
                <Link
                  to="/contact"
                  className="font-bold text-[#F5B69E] transition-colors hover:text-[#FF5A4E] hover:underline"
                >
                  Contact Support
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}

export default Login;