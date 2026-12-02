import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import BrandLogo from "./BrandLogo";

function DashboardLayout({
  badge,
  title,
  description,
  navigation,
  activeSection,
  onSectionChange,
  children,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderNavigation = (closeMenu = false) => (
    <nav aria-label={`${badge} preview sections`} className="space-y-1">
      {navigation.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => {
            onSectionChange(id);
            if (closeMenu) setMobileMenuOpen(false);
          }}
          aria-current={activeSection === id ? "page" : undefined}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-bold transition ${
            activeSection === id
              ? "bg-[#FF5A4E] text-[#141B2D]"
              : "text-[#E9E8F8]/75 hover:bg-[#26334D] hover:text-[#F4F1EA]"
          }`}
        >
          <Icon size={17} aria-hidden="true" />
          {label}
        </button>
      ))}
    </nav>
  );

  return (
    <main className="site-page min-h-[calc(100vh-3.5rem)] text-[#F4F1EA]">
      <div className="flex min-h-[calc(100vh-3.5rem)]">
        <aside className="hidden w-64 shrink-0 border-r border-[#8DB9F0]/15 bg-[#10192B]/90 px-4 py-6 lg:block">
          <Link to="/" aria-label="Skill Up home" className="mb-7 inline-flex">
            <BrandLogo compact />
          </Link>
          <p className="mb-4 rounded-lg border border-[#F5B69E]/30 bg-[#F5B69E]/10 px-3 py-2 text-[10px] font-black uppercase tracking-[0.14em] text-[#F5B69E]">
            {badge} · Demo preview
          </p>
          {renderNavigation()}
          <div className="mt-8 rounded-xl border border-[#8DB9F0]/20 bg-[#1A2338] p-3 text-xs leading-5 text-[#E9E8F8]/65">
            Sample content only. No account session, live records, or server
            actions are connected.
          </div>
        </aside>

        {mobileMenuOpen && (
          <div className="fixed inset-0 z-[70] lg:hidden">
            <button
              type="button"
              aria-label="Close preview navigation"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 h-full w-full bg-black/65"
            />
            <aside className="relative h-full w-[min(19rem,85vw)] overflow-y-auto border-r border-[#8DB9F0]/20 bg-[#10192B] p-5 shadow-2xl">
              <div className="mb-6 flex items-center justify-between">
                <Link
                  to="/"
                  aria-label="Skill Up home"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <BrandLogo compact />
                </Link>
                <button
                  type="button"
                  aria-label="Close preview navigation"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg p-2 text-[#E9E8F8] hover:bg-[#26334D]"
                >
                  <X size={20} />
                </button>
              </div>
              <p className="mb-4 rounded-lg border border-[#F5B69E]/30 bg-[#F5B69E]/10 px-3 py-2 text-[10px] font-black uppercase tracking-[0.14em] text-[#F5B69E]">
                {badge} · Demo preview
              </p>
              {renderNavigation(true)}
              <p className="mt-6 text-xs leading-5 text-[#E9E8F8]/65">
                Sample content only. No account session, live records, or
                server actions are connected.
              </p>
            </aside>
          </div>
        )}

        <section className="min-w-0 flex-1">
          <header className="border-b border-[#8DB9F0]/15 bg-[#141B2D]/85 px-4 py-4 backdrop-blur md:px-8">
            <div className="mx-auto flex max-w-[1440px] items-center gap-3">
              <button
                type="button"
                aria-label="Open preview navigation"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen(true)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8DB9F0]/25 text-[#F4F1EA] hover:bg-[#26334D] lg:hidden"
              >
                <Menu size={19} />
              </button>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[10px] font-black uppercase tracking-[0.16em] text-[#F5B69E]">
                  {badge} dashboard · frontend-only preview
                </p>
                <h1 className="mt-1 truncate text-lg font-black sm:text-xl">
                  {title}
                </h1>
                <p className="hidden text-xs text-[#E9E8F8]/60 sm:block">
                  {description}
                </p>
              </div>
              <Link
                to="/login"
                className="shrink-0 rounded-full border border-[#8DB9F0]/35 px-3 py-2 text-xs font-bold text-[#F4F1EA] transition hover:border-[#F5B69E] hover:text-[#F5B69E] sm:px-4"
              >
                Sign-in info
              </Link>
            </div>
          </header>
          <div className="mx-auto w-full max-w-[1440px] p-4 sm:p-6 md:p-8">
            {children}
          </div>
        </section>
      </div>
    </main>
  );
}

export default DashboardLayout;
