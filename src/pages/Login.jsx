import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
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

const USERS_STORAGE_KEY = "sa_registered_users";
const SESSION_KEY = "sa_auth_session";
const CURRENT_USER_KEY = "sa_current_user";
const ADMIN_FLAG_KEY = "sa_is_admin";

function getStoredUsers() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const prefilledEmail = location.state?.email || "";
  const justRegistered = Boolean(location.state?.justRegistered);

  const [formData, setFormData] = useState({
    email: prefilledEmail,
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(
    justRegistered
      ? "Demo account is stored in this browser only. No server registration occurred."
      : ""
  );

  // Forgot Password state
  const [isForgotMode, setIsForgotMode] = useState(false);
  const [resetData, setResetData] = useState({
    email: prefilledEmail,
    newPassword: "",
    confirmPassword: "",
  });
  const [showNewPassword, setShowNewPassword] = useState(false);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const trimmedEmail = formData.email.trim().toLowerCase();
    const trimmedPassword = formData.password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      setError("Please enter both email and password.");
      return;
    }

    const users = getStoredUsers();
    const matchedUser = users.find((u) => u.email === trimmedEmail);

    if (matchedUser && matchedUser.password !== trimmedPassword) {
      setError("Incorrect password. Please try again.");
      return;
    }

    const adminSession = {
      id: matchedUser?.id || Date.now().toString(),
      name: matchedUser?.name || trimmedEmail.split("@")[0] || "Admin",
      phone: matchedUser?.phone || "",
      email: trimmedEmail,
      role: "admin",
      isAdmin: true,
      isAuthenticated: true,
      loggedInAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(adminSession));
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(adminSession));
      localStorage.setItem(ADMIN_FLAG_KEY, "true");
      window.dispatchEvent(new Event("sa-auth-change"));
    } catch {
      setError("Session save nahi ho paaya. Browser storage check karein.");
      return;
    }

    setSuccess(
      "Demo sign-in is active in this browser only. No server authenticated this session."
    );
    setTimeout(() => {
      navigate("/admin", {
        replace: true,
        state: { user: adminSession, role: "admin", isAdmin: true },
      });
    }, 300);
  };

  const openForgotPassword = () => {
    setError("");
    setSuccess("");
    setResetData({
      email: formData.email.trim(),
      newPassword: "",
      confirmPassword: "",
    });
    setIsForgotMode(true);
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const trimmedEmail = resetData.email.trim().toLowerCase();
    const trimmedNew = resetData.newPassword.trim();
    const trimmedConfirm = resetData.confirmPassword.trim();

    if (!trimmedEmail || !trimmedNew || !trimmedConfirm) {
      setError("Please fill email, new password, and confirm password.");
      return;
    }

    if (trimmedNew.length < 6) {
      setError("New password kam se kam 6 characters ka hona chahiye.");
      return;
    }

    if (trimmedNew !== trimmedConfirm) {
      setError("New password aur confirm password match nahi kar rahe.");
      return;
    }

    const users = getStoredUsers();
    const userIndex = users.findIndex((u) => u.email === trimmedEmail);

    if (userIndex === -1) {
      setError(
        "Is email se koi registered account nahi mila. Pehle Create Account karein."
      );
      return;
    }

    const updatedUsers = [...users];
    updatedUsers[userIndex] = {
      ...updatedUsers[userIndex],
      password: trimmedNew,
    };

    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedUsers));
    } catch {
      setError("Password update nahi ho paaya. Browser storage check karein.");
      return;
    }

    setFormData({ email: trimmedEmail, password: "" });
    setIsForgotMode(false);
    setSuccess(
      "Demo password updated in this browser only. No server password reset occurred."
    );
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
        Demo only: this project has no secure authentication service. Do not use a real password; browser-based login and admin access are not secure.
      </p>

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
              This demo has no server-backed accounts, synced courses, or
              placement updates. The local admin preview is not secure.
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
              { value: "15,000+", label: "Students Trained" },
              { value: "8,000+", label: "Placed in Jobs" },
              { value: "24/7", label: "Portal Access" },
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

          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-[#E9E8F8]/80">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-[#FF5A4E]" />
              Local demo preview only
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-[#FF5A4E]" />
              No server sync connected
            </span>
          </div>
        </div>

        {/* RIGHT LOGIN / FORGOT PASSWORD CARD WITH BORDER */}
        <div className="lg:col-span-6">
          {!isForgotMode ? (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-4 rounded-3xl border border-[#8DB9F0]/45 bg-transparent p-6 transition-all duration-300 hover:border-[#FF5A4E] hover:bg-[#1A2338] hover:shadow-2xl sm:p-8"
            >
              <div>
                <h2 className="text-2xl font-black text-[#F4F1EA] sm:text-3xl">
                  Sign In to <span className="text-[#FF5A4E]">Account</span>
                </h2>
                <p className="mt-1 text-xs text-[#8DB9F0]">
                  Demo only: this browser can open a local admin preview; no server authentication is connected.
                </p>
              </div>

              {error && (
                <p className="rounded-xl border border-[#FF5A4E]/50 bg-[#FF5A4E]/15 px-3.5 py-2.5 text-xs font-semibold text-[#F5B69E]">
                  {error}
                </p>
              )}

              {success && (
                <p className="rounded-xl border border-[#8DB9F0]/45 bg-[#8DB9F0]/15 px-3.5 py-2.5 text-xs font-semibold text-[#8DB9F0]">
                  {success}
                </p>
              )}

              <div>
                <label className="block text-xs font-bold text-[#E9E8F8]">
                  Email Address
                </label>
                <div className="relative mt-1.5">
                  <Mail
                    size={16}
                    className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#8DB9F0]"
                  />
                  <input
                    type="email"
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
                  <label className="block text-xs font-bold text-[#E9E8F8]">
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
                    type={showPassword ? "text" : "password"}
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
                    className="absolute top-1/2 right-3.5 -translate-y-1/2 text-[#8DB9F0] transition-colors hover:text-[#FF5A4E]"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="group mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5A4E] py-3.5 text-sm font-extrabold text-[#141B2D] shadow-lg shadow-[#FF5A4E]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F5B69E]"
              >
                Open Local Demo Panel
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
            <form
              onSubmit={handleResetPassword}
              noValidate
              className="space-y-4 rounded-3xl border border-[#8DB9F0]/45 bg-transparent p-6 transition-all duration-300 hover:border-[#FF5A4E] hover:bg-[#1A2338] hover:shadow-2xl sm:p-8"
            >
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
                    Apna registered email aur naya password set karein
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setError("");
                    setSuccess("");
                    setIsForgotMode(false);
                  }}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#8DB9F0]/35 bg-transparent px-3.5 py-2 text-xs font-bold text-[#F4F1EA] transition-all duration-200 hover:border-[#FF5A4E] hover:bg-[#FF5A4E] hover:text-[#141B2D]"
                >
                  <ArrowLeft size={14} />
                  Back to Sign In
                </button>
              </div>

              {error && (
                <p className="rounded-xl border border-[#FF5A4E]/50 bg-[#FF5A4E]/15 px-3.5 py-2.5 text-xs font-semibold text-[#F5B69E]">
                  {error}
                </p>
              )}

              <div>
                <label className="block text-xs font-bold text-[#E9E8F8]">
                  Registered Email Address
                </label>
                <div className="relative mt-1.5">
                  <Mail
                    size={16}
                    className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#8DB9F0]"
                  />
                  <input
                    type="email"
                    value={resetData.email}
                    onChange={(e) =>
                      setResetData({ ...resetData, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#8DB9F0]/35 bg-transparent py-2.5 pr-3.5 pl-10 text-sm text-[#F4F1EA] outline-none transition-all duration-200 placeholder:text-[#E9E8F8]/45 hover:border-[#F5B69E] hover:bg-[#26334D] focus:border-[#FF5A4E] focus:bg-[#141B2D] focus:ring-2 focus:ring-[#FF5A4E]/25"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#E9E8F8]">
                  New Password
                </label>
                <div className="relative mt-1.5">
                  <Lock
                    size={16}
                    className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#8DB9F0]"
                  />
                  <input
                    type={showNewPassword ? "text" : "password"}
                    value={resetData.newPassword}
                    onChange={(e) =>
                      setResetData({
                        ...resetData,
                        newPassword: e.target.value,
                      })
                    }
                    placeholder="Min 6 characters"
                    className="w-full rounded-xl border border-[#8DB9F0]/35 bg-transparent py-2.5 pr-10 pl-10 text-sm text-[#F4F1EA] outline-none transition-all duration-200 placeholder:text-[#E9E8F8]/45 hover:border-[#F5B69E] hover:bg-[#26334D] focus:border-[#FF5A4E] focus:bg-[#141B2D] focus:ring-2 focus:ring-[#FF5A4E]/25"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword((prev) => !prev)}
                    className="absolute top-1/2 right-3.5 -translate-y-1/2 text-[#8DB9F0] transition-colors hover:text-[#FF5A4E]"
                  >
                    {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#E9E8F8]">
                  Confirm New Password
                </label>
                <div className="relative mt-1.5">
                  <Lock
                    size={16}
                    className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#8DB9F0]"
                  />
                  <input
                    type={showNewPassword ? "text" : "password"}
                    value={resetData.confirmPassword}
                    onChange={(e) =>
                      setResetData({
                        ...resetData,
                        confirmPassword: e.target.value,
                      })
                    }
                    placeholder="Re-enter new password"
                    className="w-full rounded-xl border border-[#8DB9F0]/35 bg-transparent py-2.5 pr-3.5 pl-10 text-sm text-[#F4F1EA] outline-none transition-all duration-200 placeholder:text-[#E9E8F8]/45 hover:border-[#F5B69E] hover:bg-[#26334D] focus:border-[#FF5A4E] focus:bg-[#141B2D] focus:ring-2 focus:ring-[#FF5A4E]/25"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="group mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5A4E] py-3.5 text-sm font-extrabold text-[#141B2D] shadow-lg shadow-[#FF5A4E]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F5B69E]"
              >
                Update Password
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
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