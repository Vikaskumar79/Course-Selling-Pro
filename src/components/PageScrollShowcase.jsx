import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Home, Info, BookOpen, PhoneCall, ArrowUpRight } from "lucide-react";

const fourPages = [
  {
    id: "home",
    title: "Home",
    subtitle: "Hero, Stats & Career Launchpad",
    to: "/",
    sectionId: "section-home",
    icon: Home,
  },
  {
    id: "about",
    title: "About",
    subtitle: "Vision, Benefits & Expert Trainers",
    to: "/about",
    sectionId: "section-about",
    icon: Info,
  },
  {
    id: "course",
    title: "Course",
    subtitle: "All Skill Programs & Pricing",
    to: "/courses",
    sectionId: "section-course",
    icon: BookOpen,
  },
  {
    id: "contact",
    title: "Contact",
    subtitle: "Career Guidance & Support Desk",
    to: "/contact",
    sectionId: "section-contact",
    icon: PhoneCall,
  },
];

function PageScrollShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const ratio =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollPercent(Math.round(ratio * 100));

      const nextIndex = Math.min(
        fourPages.length - 1,
        Math.floor(ratio * fourPages.length)
      );
      setActiveIndex(nextIndex);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCardClick = (e, item) => {
    const sectionEl = document.getElementById(item.sectionId);
    if (sectionEl) {
      e.preventDefault();
      sectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      aria-label="Pages Scroll Overview"
      className="border-y border-slate-200 bg-slate-50/90 px-4 py-12 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-orange-500">
              Interactive Scroll Journey
            </span>
            <h2 className="mt-1.5 text-2xl font-extrabold text-[#071b3b] sm:text-3xl">
              Explore All Pages While You Scroll
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600 shadow-2xs sm:self-auto">
            <span className="h-2 w-2 rounded-full bg-orange-500" />
            <span>Scroll Progress: {scrollPercent}%</span>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {fourPages.map((page, index) => {
            const Icon = page.icon;
            const isActive = index === activeIndex;
            const isPassed = index < activeIndex;

            return (
              <Link
                key={page.id}
                to={page.to}
                onClick={(e) => handleCardClick(e, page)}
                className={`group relative flex flex-col justify-between rounded-2xl border p-5 transition-all duration-300 ${
                  isActive
                    ? "-translate-y-1 border-orange-500 bg-[#071b3b] text-white shadow-xl shadow-[#071b3b]/15"
                    : isPassed
                    ? "border-orange-200 bg-white text-[#071b3b] shadow-sm hover:-translate-y-1 hover:border-orange-400"
                    : "border-slate-200 bg-white text-[#071b3b] shadow-2xs hover:-translate-y-1 hover:border-orange-400 hover:shadow-md"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-lg px-2.5 py-1 text-xs font-extrabold ${
                        isActive
                          ? "bg-orange-500 text-white"
                          : "bg-orange-50 text-orange-600"
                      }`}
                    >
                      {page.title}
                    </span>

                    <div
                      className={`rounded-xl p-2 transition-colors ${
                        isActive
                          ? "bg-white/10 text-orange-400"
                          : "bg-slate-100 text-[#071b3b] group-hover:bg-orange-100 group-hover:text-orange-600"
                      }`}
                    >
                      <Icon size={18} />
                    </div>
                  </div>

                  <h3 className="mt-4 text-xl font-extrabold">{page.title}</h3>
                  <p
                    className={`mt-1 text-sm leading-6 ${
                      isActive ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    {page.subtitle}
                  </p>
                </div>

                <div
                  className={`mt-5 flex items-center justify-between border-t pt-3.5 text-xs font-bold ${
                    isActive
                      ? "border-white/15 text-orange-300"
                      : "border-slate-100 text-[#071b3b] group-hover:text-orange-600"
                  }`}
                >
                  <span>
                    {isActive ? "Active in Scroll" : `Open ${page.title}`}
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default PageScrollShowcase;