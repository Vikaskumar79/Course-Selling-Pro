import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Bell, ChevronLeft, GraduationCap, Menu, X } from "lucide-react";
import BrandLogo from "./BrandLogo";

function DashboardLayout({
  badge,
  title,
  description,
  navigation,
  activeSection,
  onSectionChange,
  unreadCount = 0,
  children,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const mobileDialogRef = useRef(null);
  const activePage = navigation.find((item) => item.id === activeSection);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const dialog = mobileDialogRef.current;
    const menuButton = menuButtonRef.current;
    const focusableSelector = 'button:not([disabled]), a[href]';
    dialog?.querySelector(focusableSelector)?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        return;
      }
      if (event.key !== "Tab" || !dialog) return;
      const focusable = [...dialog.querySelectorAll(focusableSelector)];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      menuButton?.focus();
    };
  }, [mobileMenuOpen]);

  const renderNavigation = (closeMenu = false) => (
    <nav aria-label="Student portal sections" className="space-y-1">
      {navigation.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => {
            onSectionChange(id);
            if (closeMenu) setMobileMenuOpen(false);
          }}
          aria-current={activeSection === id ? "page" : undefined}
          className={`group flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs font-extrabold transition ${
            activeSection === id
              ? "bg-gradient-to-r from-[#FF665B] to-[#F39A88] text-[#291C2B] shadow-[0_8px_24px_rgba(255,102,91,.18)]"
              : "text-[#E9E8F8]/75 hover:bg-white/[.08] hover:text-white"
          }`}
        >
          <Icon size={17} aria-hidden="true" className={activeSection === id ? "text-[#291C2B]" : "text-[#9DB7E4] group-hover:text-[#FFB0A1]"} />
          <span>{label}</span>
          {activeSection === id && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#743A50]" aria-hidden="true" />}
        </button>
      ))}
    </nav>
  );

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <main className="site-page student-portal-shell min-h-[calc(100vh-3.5rem)] bg-[#F4F4FA] text-[#17243D]">
      <a href="#student-portal-content" className="sr-only z-[120] rounded-lg bg-white px-4 py-3 text-sm font-bold text-[#17243D] focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to portal content
      </a>
      <div className="flex min-h-[calc(100vh-3.5rem)]">
        <aside className="sticky top-0 hidden h-screen w-[272px] shrink-0 flex-col border-r border-white/10 bg-[#10192B] px-4 py-5 text-white lg:flex">
          <Link to="/" aria-label="Skill Up home" className="mb-6 inline-flex px-2">
            <BrandLogo compact />
          </Link>
          <div className="mb-5 rounded-2xl border border-[#F5B69E]/20 bg-gradient-to-br from-[#1A2947] to-[#211D35] p-4">
            <p className="text-[9px] font-black uppercase tracking-[.17em] text-[#FFB0A1]">Student portal</p>
            <p className="mt-1 text-[10px] leading-4 text-white/60">DEMO / LOCAL PREVIEW</p>
            <div className="mt-4 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#FF665B] to-[#F2AE9A] text-xs font-black text-[#291C2B]">
                SU
              </span>
              <div>
                <p className="text-xs font-extrabold">Sample learner</p>
                <p className="mt-0.5 text-[9px] text-white/55">No account session</p>
              </div>
            </div>
          </div>
          <p className="mb-2 px-3 text-[9px] font-black uppercase tracking-[.18em] text-[#8DB9F0]/65">Your workspace</p>
          {renderNavigation()}
          <div className="mt-auto space-y-3 border-t border-white/10 pt-4">
            <p className="rounded-xl border border-[#8DB9F0]/15 bg-white/[.04] px-3 py-3 text-[10px] leading-5 text-[#E9E8F8]/60">
              Fictional learner records only. Progress and preferences stay temporary and local to this page.
            </p>
            <Link to="/" className="flex min-h-10 items-center gap-2 rounded-lg px-3 py-2 text-[10px] font-bold text-[#E9E8F8]/70 hover:bg-white/[.07] hover:text-white">
              <ChevronLeft size={14} aria-hidden="true" /> Back to public site
            </Link>
          </div>
        </aside>

        {mobileMenuOpen && (
          <div className="fixed inset-0 z-[90] lg:hidden">
            <button type="button" aria-label="Close student portal navigation" onClick={closeMobileMenu} className="absolute inset-0 h-full w-full bg-[#071020]/70 backdrop-blur-sm" />
            <aside
              ref={mobileDialogRef}
              role="dialog"
              aria-modal="true"
              aria-label="Student portal navigation"
              className="relative flex h-full w-[min(21rem,88vw)] flex-col overflow-y-auto bg-[#10192B] p-5 text-white shadow-2xl"
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <Link to="/" aria-label="Skill Up home" onClick={closeMobileMenu}><BrandLogo compact /></Link>
                <button type="button" aria-label="Close student portal navigation" onClick={closeMobileMenu} className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-white hover:bg-white/10">
                  <X size={18} />
                </button>
              </div>
              <div className="mb-5 rounded-2xl border border-[#F5B69E]/20 bg-gradient-to-br from-[#1A2947] to-[#211D35] p-4">
                <p className="text-[9px] font-black uppercase tracking-[.17em] text-[#FFB0A1]">DEMO / LOCAL PREVIEW</p>
                <p className="mt-1 text-[10px] leading-4 text-white/60">Fictional student data · no authentication</p>
              </div>
              {renderNavigation(true)}
              <Link to="/" onClick={closeMobileMenu} className="mt-5 flex min-h-10 items-center gap-2 rounded-lg px-3 py-2 text-[10px] font-bold text-[#E9E8F8]/70 hover:bg-white/[.07] hover:text-white">
                <ChevronLeft size={14} aria-hidden="true" /> Back to public site
              </Link>
            </aside>
          </div>
        )}

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 border-b border-[#E5E6EE] bg-white/95 px-3 py-3 shadow-[0_4px_18px_rgba(28,38,64,.04)] backdrop-blur sm:px-5 lg:px-8">
            <div className="mx-auto flex max-w-[1500px] items-center gap-3">
              <button
                ref={menuButtonRef}
                type="button"
                aria-label="Open student portal navigation"
                aria-expanded={mobileMenuOpen}
                aria-haspopup="dialog"
                onClick={() => setMobileMenuOpen(true)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DADCE8] text-[#34415B] hover:border-[#D95056] hover:text-[#B94248] lg:hidden"
              >
                <Menu size={19} aria-hidden="true" />
              </button>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[9px] font-black uppercase tracking-[.16em] text-[#B94248]">Student portal · DEMO / LOCAL PREVIEW</span>
                  <span className="hidden h-1 w-1 rounded-full bg-[#B7BDCA] sm:inline-block" />
                  <span className="hidden text-[9px] font-bold text-[#818BA0] sm:inline">{activePage?.label ?? badge}</span>
                </div>
                <h1 className="mt-0.5 truncate text-base font-black tracking-tight text-[#17243D] sm:text-lg">{title}</h1>
                <p className="hidden truncate text-[10px] text-[#7C879B] md:block">{description}</p>
              </div>
              <button
                type="button"
                aria-label={`Open notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}
                onClick={() => onSectionChange("notifications")}
                className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DADCE8] bg-white text-[#46536B] transition hover:border-[#D95056] hover:text-[#B94248]"
              >
                <Bell size={17} aria-hidden="true" />
                {unreadCount > 0 && <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D95056] px-1 text-[8px] font-black text-white">{unreadCount > 9 ? "9+" : unreadCount}</span>}
              </button>
              <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FF665B] to-[#F2AE9A] text-[10px] font-black text-[#291C2B] sm:flex">
                <GraduationCap size={17} aria-hidden="true" />
              </div>
            </div>
          </header>
          <section id="student-portal-content" tabIndex={-1} className="mx-auto w-full max-w-[1500px] p-3 sm:p-5 lg:p-8">
            <div className="mb-5 flex items-start gap-3 rounded-xl border border-[#E9DDF0] bg-white px-3.5 py-3 shadow-[0_5px_18px_rgba(28,38,64,.035)] sm:px-4">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FFF0ED] text-[#B94248]"><GraduationCap size={15} aria-hidden="true" /></span>
              <p className="text-[10px] leading-5 text-[#5D6880]">
                <strong className="font-black text-[#B94248]">DEMO / LOCAL PREVIEW.</strong> Names, courses, classes, progress, and notifications are fictional. Interactions are temporary; no real learner account, service, or server is connected.
              </p>
            </div>
            {children}
          </section>
          <footer className="border-t border-[#E2E3EB] bg-white px-4 py-4 text-center text-[9px] text-[#8992A4] sm:text-left sm:px-8">
            Student Learning Portal · fictional frontend preview · <Link to="/login" className="font-bold text-[#59657C] underline decoration-[#DADCE8] underline-offset-2 hover:text-[#B94248]">Authentication is not connected</Link>
          </footer>
        </div>
      </div>
    </main>
  );
}

export default DashboardLayout;
