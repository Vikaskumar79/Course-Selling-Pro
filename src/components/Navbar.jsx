import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";
import { clearAuthSession, getAuthSession } from "../utils/auth";

const NAV_ITEMS = [
  { label: "Home", to: "/", end: true },
  { label: "About Us", to: "/about" },
  { label: "Training", to: "/courses" },
  { label: "Career & Placement", to: "/placements" },
  { label: "Testimonials", to: "/#testimonials" },
  { label: "FAQs", to: "/#faqs" },
  { label: "Contact Us", to: "/contact" },
];

function resolveActiveUser() {
  const helperSession = getAuthSession();
  if (helperSession) return helperSession;

  try {
    const rawCurrent = localStorage.getItem("sa_current_user");
    if (rawCurrent) {
      const parsed = JSON.parse(rawCurrent);
      if (parsed && (parsed.email || parsed.name || parsed.id)) {
        return {
          ...parsed,
          role: parsed.role || "student",
        };
      }
    }

    const rawStudent = localStorage.getItem("sa_student_user");
    if (rawStudent) {
      const parsed = JSON.parse(rawStudent);
      if (parsed && (parsed.email || parsed.name)) {
        return {
          ...parsed,
          role: parsed.role || "student",
        };
      }
    }
  } catch {
    return null;
  }

  return null;
}

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [session, setSession] = useState(() => resolveActiveUser());

  useEffect(() => {
    setSession(resolveActiveUser());
  }, [location.pathname]);

  useEffect(() => {
    const syncAuth = () => setSession(resolveActiveUser());
    window.addEventListener("sa-auth-change", syncAuth);
    window.addEventListener("storage", syncAuth);
    return () => {
      window.removeEventListener("sa-auth-change", syncAuth);
      window.removeEventListener("storage", syncAuth);
    };
  }, []);

  const handleLogout = () => {
    try {
      clearAuthSession();
      localStorage.removeItem("sa_current_user");
      localStorage.removeItem("sa_student_user");
    } catch {
      // ignore storage errors
    }
    setSession(null);
    setMobileOpen(false);
    window.dispatchEvent(new Event("sa-auth-change"));
    navigate("/login", { replace: true });
  };

  const isAdmin = session?.role === "admin";
  const dashboardPath = isAdmin ? "/admin" : "/dashboard";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#8DB9F0]/15 bg-[#06132D]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1380px] items-center justify-between px-4 md:px-7">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          aria-label="Skill Up home"
          className="inline-flex shrink-0 items-center text-[#F4F1EA] transition-transform duration-200 hover:scale-105 focus:outline-none"
        >
          <span className="flex items-center gap-2">
            <svg
              aria-hidden="true"
              viewBox="0 0 42 36"
              className="h-8 w-9 text-[#FF665D]"
              fill="none"
            >
              <path
                d="M4 7c7 0 7 6 14 6s7-6 14-6m-28 11c7 0 7 6 14 6s7-6 14-6m-28 11c7 0 7 6 14 6s7-6 14-6"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="4"
              />
            </svg>
            <span className="flex flex-col leading-none">
              <span className="text-xl font-black tracking-tight">
                Skill <span className="text-[#FF665D]">Up</span>
              </span>
              <span className="mt-1 text-[8px] font-semibold tracking-wide text-[#E9E8F8]/75">
                Learn. Practice. Grow.
              </span>
            </span>
          </span>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden items-center gap-0.5 xl:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `rounded-full px-2.5 py-2 text-[10px] font-bold whitespace-nowrap transition-all duration-200 xl:px-3 xl:text-xs ${
                  (item.to.includes("#")
                    ? location.hash === item.to.slice(item.to.indexOf("#"))
                    : isActive && (!item.end || !location.hash))
                    ? "bg-gradient-to-r from-[#FF665D] to-[#FF8A70] text-[#10234B] shadow-sm"
                    : "bg-transparent text-[#F4F1EA] hover:bg-[#26334D] hover:text-[#F5B69E]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* RIGHT ACTIONS */}
        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          {!session ? (
            <>
              <Link
                to="/login"
                className="rounded-full border border-white/50 px-3.5 py-2 text-[10px] font-extrabold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF665D] hover:bg-[#FF665D] hover:text-[#10234B] xl:text-xs"
              >
                Log In
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-gradient-to-r from-[#FF665D] to-[#FF8A70] px-3.5 py-2 text-[10px] font-extrabold text-[#10234B] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 xl:text-xs"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <>
              <Link
                to={dashboardPath}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A4E] px-4 py-2 text-xs font-extrabold text-[#141B2D] shadow-sm shadow-[#FF5A4E]/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5B69E]"
              >
                {isAdmin ? (
                  <ShieldCheck size={14} />
                ) : (
                  <LayoutDashboard size={14} />
                )}
                <span>Dashboard</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#E9E8F8] px-4 py-2 text-xs font-extrabold text-[#141B2D] shadow-sm shadow-[#8DB9F0]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5B69E]"
              >
                <LogOut size={14} />
                <span>Logout</span>
              </button>
            </>
          )}
        </div>

        {/* MOBILE TOGGLE */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          aria-controls="skill-up-mobile-menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-transparent text-[#F4F1EA] transition-colors duration-200 hover:bg-[#FF5A4E] hover:text-[#141B2D] xl:hidden"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div id="skill-up-mobile-menu" className="mx-auto mt-2 max-w-7xl px-4 xl:hidden">
          <div className="rounded-3xl bg-[#1A2338] p-5 shadow-2xl">
            <div className="flex flex-col space-y-1.5">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-3.5 py-2 text-sm font-bold transition-colors ${
                      isActive
                        ? "bg-[#E9E8F8] text-[#141B2D]"
                        : "bg-transparent text-[#F4F1EA] hover:bg-[#26334D] hover:text-[#F5B69E]"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <div className="flex items-center gap-2 pt-3">
                {!session ? (
                  <>
                    <Link
                      to="/register"
                      onClick={() => setMobileOpen(false)}
                      className="flex-1 rounded-full bg-[#E9E8F8] py-2.5 text-center text-xs font-extrabold text-[#141B2D] shadow-sm shadow-[#8DB9F0]/25 transition-colors hover:bg-[#F5B69E]"
                    >
                      Register
                    </Link>
                    <Link
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      className="flex-1 rounded-full bg-[#FF5A4E] py-2.5 text-center text-xs font-extrabold text-[#141B2D] transition-colors hover:bg-[#F5B69E]"
                    >
                      Login
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      to={dashboardPath}
                      onClick={() => setMobileOpen(false)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#FF5A4E] py-2.5 text-center text-xs font-extrabold text-[#141B2D] transition-colors hover:bg-[#F5B69E]"
                    >
                      {isAdmin ? (
                        <ShieldCheck size={14} />
                      ) : (
                        <LayoutDashboard size={14} />
                      )}
                      <span>Dashboard</span>
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#E9E8F8] py-2.5 text-center text-xs font-extrabold text-[#141B2D] shadow-sm shadow-[#8DB9F0]/25 transition-colors hover:bg-[#F5B69E]"
                    >
                      <LogOut size={14} />
                      <span>Logout</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;