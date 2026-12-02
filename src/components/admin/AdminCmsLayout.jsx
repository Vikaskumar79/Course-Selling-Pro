import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  Album,
  Bell,
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  ChartNoAxesCombined,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clapperboard,
  FileBadge,
  FileText,
  FolderOpen,
  GraduationCap,
  Image,
  LayoutDashboard,
  Menu,
  Megaphone,
  MessageSquareQuote,
  Percent,
  Settings,
  Users,
  UserRoundCog,
  X,
} from "lucide-react";
import BrandLogo from "../BrandLogo";

const cmsNavigationGroups = [
  {
    label: "Workspace",
    items: [{ id: "overview", label: "Overview", icon: LayoutDashboard }],
  },
  {
    label: "Learning",
    items: [
      { id: "courses", label: "Courses", icon: BookOpen },
      { id: "course-builder", label: "Course builder", icon: Album },
      { id: "modules-lectures", label: "Modules & lectures", icon: Clapperboard },
      { id: "media", label: "Media library", icon: FolderOpen },
      { id: "batches", label: "Batches & schedules", icon: CalendarDays },
      { id: "categories", label: "Categories", icon: ChartNoAxesCombined },
    ],
  },
  {
    label: "People",
    items: [
      { id: "instructors", label: "Instructors", icon: UserRoundCog },
      { id: "students", label: "Students", icon: Users },
      { id: "enrollments", label: "Enrollments", icon: GraduationCap },
    ],
  },
  {
    label: "Engagement",
    items: [
      { id: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
      { id: "faqs", label: "FAQs", icon: CircleHelp },
      { id: "certificates", label: "Certificates", icon: FileBadge },
      { id: "placements", label: "Placements", icon: BriefcaseBusiness },
      { id: "coupons", label: "Coupons", icon: Percent },
    ],
  },
  {
    label: "Website",
    items: [
      { id: "website-content", label: "Website content", icon: FileText },
      { id: "banners", label: "Banners", icon: Image },
      { id: "announcements", label: "Announcements", icon: Megaphone },
    ],
  },
  {
    label: "System",
    items: [{ id: "settings", label: "Settings", icon: Settings }],
  },
];

const allNavigation = cmsNavigationGroups.flatMap((group) => group.items);

function NavigationContent({ activeSection, onSectionChange, collapsed, closeMenu }) {
  return (
    <nav aria-label="Admin preview sections" className="space-y-5">
      {cmsNavigationGroups.map((group) => (
        <div key={group.label}>
          {!collapsed && (
            <p className="mb-2 px-3 text-[9px] font-black uppercase tracking-[0.18em] text-[#8DB9F0]/65">
              {group.label}
            </p>
          )}
          <div className="space-y-1">
            {group.items.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                title={collapsed ? label : undefined}
                aria-label={collapsed ? label : undefined}
                aria-current={activeSection === id ? "page" : undefined}
                onClick={() => {
                  onSectionChange(id);
                  closeMenu?.();
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs font-bold transition ${
                  activeSection === id
                    ? "bg-[#FF5A4E] text-[#141B2D] shadow-[0_8px_24px_rgba(255,90,78,.17)]"
                    : "text-[#E9E8F8]/75 hover:bg-[#26334D] hover:text-[#F4F1EA]"
                } ${collapsed ? "justify-center px-2" : ""}`}
              >
                <Icon size={16} aria-hidden="true" />
                {!collapsed && <span className="truncate">{label}</span>}
              </button>
            ))}
          </div>
        </div>
      ))}
    </nav>
  );
}

function AdminCmsLayout({
  activeSection,
  onSectionChange,
  activity = [],
  storageError,
  siteLabel,
  children,
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const currentPage = allNavigation.find((item) => item.id === activeSection);
  const matchingPages = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return [];
    return allNavigation
      .filter((item) => item.label.toLowerCase().includes(query))
      .slice(0, 5);
  }, [search]);

  const selectPage = (id) => {
    onSectionChange(id);
    setMobileMenuOpen(false);
    setSearch("");
  };

  const renderSidebarFooter = (compact = false) => (
    <div className={`mt-6 border-t border-[#8DB9F0]/15 pt-4 ${compact ? "space-y-2" : "space-y-2"}`}>
      {!compact && (
        <p className="rounded-xl border border-[#F5B69E]/20 bg-[#F5B69E]/[0.06] px-3 py-2 text-[10px] leading-4 text-[#F5B69E]">
          Sample CMS only. No account permissions or server changes.
        </p>
      )}
      <Link
        to="/dashboard-preview"
        onClick={() => setMobileMenuOpen(false)}
        className={`flex items-center gap-2 rounded-lg px-3 py-2 text-[11px] font-bold text-[#E9E8F8]/70 hover:bg-[#26334D] hover:text-[#F4F1EA] ${compact ? "justify-center px-2" : ""}`}
        title={compact ? "Student dashboard preview" : undefined}
      >
        <GraduationCap size={15} />
        {!compact && "Student dashboard preview"}
      </Link>
      <Link
        to="/"
        onClick={() => setMobileMenuOpen(false)}
        className={`flex items-center gap-2 rounded-lg px-3 py-2 text-[11px] font-bold text-[#E9E8F8]/70 hover:bg-[#26334D] hover:text-[#F4F1EA] ${compact ? "justify-center px-2" : ""}`}
        title={compact ? "Back to public site" : undefined}
      >
        <ChevronLeft size={15} />
        {!compact && "Back to public site"}
      </Link>
    </div>
  );

  return (
    <main className="site-page min-h-[calc(100vh-3.5rem)] text-[#F4F1EA]">
      <div className="flex min-h-[calc(100vh-3.5rem)]">
        <aside
          className={`sticky top-0 hidden h-screen shrink-0 flex-col border-r border-[#8DB9F0]/15 bg-[#10192B]/95 px-3 py-5 lg:flex ${
            sidebarCollapsed ? "w-[76px]" : "w-[270px]"
          } transition-[width] duration-200`}
        >
          <div className={`mb-5 flex items-center ${sidebarCollapsed ? "justify-center" : "justify-between gap-2 px-2"}`}>
            {!sidebarCollapsed && (
              <Link to="/" aria-label="Skill Up home">
                <BrandLogo compact />
              </Link>
            )}
            {sidebarCollapsed && (
              <Link to="/" aria-label="Skill Up home">
                <svg aria-hidden="true" viewBox="0 0 42 36" className="h-8 w-9 text-[#FF5A4E]" fill="none">
                  <path d="M4 7c7 0 7 6 14 6s7-6 14-6m-28 11c7 0 7 6 14 6s7-6 14-6m-28 11c7 0 7 6 14 6s7-6 14-6" stroke="currentColor" strokeLinecap="round" strokeWidth="4" />
                </svg>
              </Link>
            )}
            <button
              type="button"
              onClick={() => setSidebarCollapsed((value) => !value)}
              className="rounded-lg border border-[#8DB9F0]/20 p-2 text-[#E9E8F8]/75 hover:border-[#F5B69E] hover:text-[#F5B69E]"
              aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </button>
          </div>
          {!sidebarCollapsed && (
            <div className="mb-4 rounded-xl border border-[#F5B69E]/25 bg-[#F5B69E]/[0.07] px-3 py-2">
              <p className="text-[9px] font-black uppercase tracking-[0.14em] text-[#F5B69E]">Admin CMS · Preview</p>
              <p className="mt-1 text-[10px] leading-4 text-[#E9E8F8]/70">Non-production demo data</p>
            </div>
          )}
          <div className="min-h-0 flex-1 overflow-y-auto pr-1">
            <NavigationContent
              activeSection={activeSection}
              onSectionChange={selectPage}
              collapsed={sidebarCollapsed}
            />
          </div>
          {renderSidebarFooter(sidebarCollapsed)}
        </aside>

        {mobileMenuOpen && (
          <div className="fixed inset-0 z-[90] lg:hidden">
            <button
              type="button"
              aria-label="Close admin preview navigation"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 h-full w-full bg-black/70"
            />
            <aside className="relative flex h-full w-[min(21rem,88vw)] flex-col overflow-y-auto border-r border-[#8DB9F0]/20 bg-[#10192B] p-4 shadow-2xl">
              <div className="mb-5 flex items-center justify-between">
                <Link to="/" aria-label="Skill Up home">
                  <BrandLogo compact />
                </Link>
                <button
                  type="button"
                  aria-label="Close admin preview navigation"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg p-2 text-[#E9E8F8] hover:bg-[#26334D]"
                >
                  <X size={19} />
                </button>
              </div>
              <p className="mb-4 rounded-xl border border-[#F5B69E]/25 bg-[#F5B69E]/[0.07] px-3 py-2 text-[10px] font-black uppercase tracking-[0.14em] text-[#F5B69E]">
                Admin CMS · Demo preview
              </p>
              <div className="min-h-0 flex-1 overflow-y-auto">
                <NavigationContent
                  activeSection={activeSection}
                  onSectionChange={selectPage}
                  collapsed={false}
                  closeMenu={() => setMobileMenuOpen(false)}
                />
              </div>
              {renderSidebarFooter(false)}
            </aside>
          </div>
        )}

        <section className="min-w-0 flex-1">
          <header className="sticky top-0 z-40 border-b border-[#8DB9F0]/15 bg-[#141B2D]/95 px-3 py-3 backdrop-blur-md sm:px-5 lg:px-7">
            <div className="mx-auto flex max-w-[1600px] items-center gap-3">
              <button
                type="button"
                aria-label="Open admin preview navigation"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen(true)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8DB9F0]/25 text-[#F4F1EA] hover:bg-[#26334D] lg:hidden"
              >
                <Menu size={19} />
              </button>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[9px] font-black uppercase tracking-[0.17em] text-[#F5B69E] sm:text-[10px]">
                  Admin preview <span className="px-1 text-[#8DB9F0]/65">/</span> {currentPage?.label}
                </p>
                <h1 className="mt-0.5 truncate text-base font-black sm:text-lg">{currentPage?.label}</h1>
              </div>
              <div className="relative hidden w-[min(28vw,300px)] md:block">
                <label className="sr-only" htmlFor="admin-section-search">Find a CMS section</label>
                <input
                  id="admin-section-search"
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && matchingPages[0]) selectPage(matchingPages[0].id);
                    if (event.key === "Escape") setSearch("");
                  }}
                  placeholder="Find a section..."
                  className="w-full rounded-xl py-2 pl-3 pr-3 text-xs"
                />
                {matchingPages.length > 0 && (
                  <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-[#8DB9F0]/25 bg-[#1A2338] p-1 shadow-xl">
                    {matchingPages.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => selectPage(item.id)}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-bold hover:bg-[#26334D]"
                      >
                        <item.icon size={14} className="text-[#F5B69E]" />
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="relative">
                <button
                  type="button"
                  aria-label="View recent preview activity"
                  aria-expanded={showNotifications}
                  onClick={() => setShowNotifications((value) => !value)}
                  className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#8DB9F0]/25 text-[#E9E8F8]/80 hover:border-[#F5B69E] hover:text-[#F5B69E]"
                >
                  <Bell size={17} />
                  {activity.length > 0 && <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#FF5A4E]" />}
                </button>
                {showNotifications && (
                  <div className="absolute right-0 top-full z-50 mt-2 w-[min(20rem,85vw)] rounded-2xl border border-[#8DB9F0]/25 bg-[#1A2338] p-4 shadow-2xl">
                    <div className="mb-3 flex items-center justify-between">
                      <div>
                        <h2 className="text-sm font-black">Recent activity</h2>
                        <p className="mt-1 text-[10px] text-[#E9E8F8]/60">Sample events · preview only</p>
                      </div>
                      <button
                        type="button"
                        aria-label="Close activity panel"
                        onClick={() => setShowNotifications(false)}
                        className="rounded-lg p-1.5 text-[#E9E8F8]/60 hover:bg-[#26334D]"
                      >
                        <X size={15} />
                      </button>
                    </div>
                    <ul className="max-h-64 space-y-2 overflow-y-auto">
                      {activity.slice(0, 5).map((item) => (
                        <li key={item.id} className="flex gap-2 rounded-lg bg-[#141B2D]/65 p-2.5">
                          <Activity size={14} className="mt-0.5 shrink-0 text-[#F5B69E]" />
                          <div>
                            <p className="text-[11px] font-bold">{item.title}</p>
                            <p className="mt-1 text-[10px] text-[#E9E8F8]/55">{item.detail}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                    {activity.length === 0 && <p className="text-xs text-[#E9E8F8]/60">No sample activity yet.</p>}
                  </div>
                )}
              </div>
              <span className="hidden max-w-48 truncate rounded-full border border-[#F5B69E]/25 bg-[#F5B69E]/[0.07] px-3 py-2 text-[9px] font-black uppercase tracking-wide text-[#F5B69E] sm:inline-flex">
                {siteLabel || "Preview only"}
              </span>
            </div>
          </header>

          <div className="mx-auto w-full max-w-[1600px] p-3 sm:p-5 lg:p-7">
            <div className="mb-5 rounded-2xl border border-[#F5B69E]/25 bg-[#F5B69E]/[0.06] px-4 py-3 sm:flex sm:items-center sm:gap-3">
              <span className="mb-2 inline-flex rounded-md bg-[#F5B69E]/10 px-2 py-1 text-[9px] font-black uppercase tracking-wider text-[#F5B69E] sm:mb-0">
                Frontend demo
              </span>
              <p className="text-[11px] leading-5 text-[#E9E8F8]/75">
                Fictional CMS data only. Changes stay in this browser as a local preview; no real user, published website, server, or account is changed.
              </p>
            </div>
            {storageError && (
              <div role="alert" className="mb-5 rounded-xl border border-amber-300/30 bg-amber-300/[0.07] px-4 py-3 text-xs leading-5 text-amber-100">
                {storageError}
              </div>
            )}
            {children}
          </div>
        </section>
      </div>
    </main>
  );
}

export default AdminCmsLayout;
