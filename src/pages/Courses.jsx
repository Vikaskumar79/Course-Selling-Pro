import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BarChart3,
  Briefcase,
  ChevronDown,
  ChevronUp,
  Cpu,
  Database,
  Handshake,
  Headphones,
  Layers,
  PhoneCall,
  Rocket,
  ShieldCheck,
  Target,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";

const HERO_TRAINING_IMAGE = "/skillup-hero-office-background.jpg";
const FALLBACK_HERO_IMAGE = "/file_00000000a80881fdbbb6d257c14b026b.png";

const HERO_HIGHLIGHTS = [
  { label: "Industry-Relevant Curriculum", icon: Briefcase },
  { label: "Expert Trainers", icon: Users },
  { label: "Certification", icon: Award },
];

const TRAINING_MODULES = [
  {
    id: "alpha",
    moduleLabel: "Module 1",
    title: "Alpha",
    subtitle: "Build Your Communication Skills",
    badgeIcon: Headphones,
    exploreLabel: "Explore Alpha",
    exploreTo: "/courses",
    trainings: [
      { name: "Telecalling", icon: PhoneCall },
      { name: "Telesales", icon: TrendingUp },
      { name: "Sales", icon: Handshake },
      { name: "Customer Support", icon: Headphones },
      { name: "BPO", icon: Users },
      { name: "CRM", icon: Database },
    ],
  },
  {
    id: "skill-hub",
    moduleLabel: "Module 2",
    title: "Skill Hub",
    subtitle: "Grow Your Skills Further",
    badgeIcon: BarChart3,
    exploreLabel: "Explore Skill Hub",
    exploreTo: "/courses/digital-skills-hub",
    trainings: [
      { name: "Digital Sales Funnel", icon: TrendingUp },
      { name: "Lead Qualification", icon: BarChart3 },
      { name: "Objection Handling", icon: Handshake },
      { name: "Client Follow-Up", icon: PhoneCall },
      { name: "Pipeline Tracking", icon: Database },
    ],
  },
  {
    id: "great-vibe",
    moduleLabel: "Module 3",
    title: "Great Vibe",
    subtitle: "Enhance Your Professional Edge",
    badgeIcon: Users,
    exploreLabel: "Explore Great Vibe",
    exploreTo: "/courses/iconic",
    trainings: [
      { name: "Business Communication", icon: Headphones },
      { name: "Client Etiquette", icon: Users },
      { name: "Team Collaboration", icon: Handshake },
      { name: "Target Execution", icon: BarChart3 },
      { name: "Confidence & Pitching", icon: TrendingUp },
    ],
  },
  {
    id: "career-pro",
    moduleLabel: "Module 4",
    title: "Career Pro",
    subtitle: "Get Job Ready & Go Ahead",
    badgeIcon: Briefcase,
    exploreLabel: "Browse Courses",
    exploreTo: "/courses",
    trainings: [
      { name: "Interview Preparation", icon: Briefcase },
      { name: "Live CRM Practice", icon: Database },
      { name: "Offer & Experience Guidance", icon: Award },
      { name: "Performance Reporting", icon: BarChart3 },
      { name: "Corporate Readiness", icon: Trophy },
    ],
  },
  {
    id: "lead-mastery",
    moduleLabel: "Module 5",
    title: "Lead Mastery",
    subtitle: "Convert Prospects Into Clients",
    badgeIcon: Target,
    exploreLabel: "Explore Lead Mastery",
    exploreTo: "/courses",
    trainings: [
      { name: "Cold Outreach Scripts", icon: PhoneCall },
      { name: "Inbound Lead Handling", icon: Headphones },
      { name: "High-Intent Filtering", icon: Target },
      { name: "Deal Closing Techniques", icon: Handshake },
      { name: "Conversion Analytics", icon: BarChart3 },
    ],
  },
  {
    id: "crm-automation",
    moduleLabel: "Module 6",
    title: "CRM & Automation",
    subtitle: "Master Modern Sales Tools",
    badgeIcon: Cpu,
    exploreLabel: "Browse Courses",
    exploreTo: "/courses",
    trainings: [
      { name: "CRM Dashboard Setup", icon: Database },
      { name: "Automated Follow-Ups", icon: Cpu },
      { name: "Daily Call Logs & KPIs", icon: BarChart3 },
      { name: "Ticket & Query Routing", icon: Layers },
      { name: "Client Retention Workflows", icon: ShieldCheck },
    ],
  },
  {
    id: "corporate-edge",
    moduleLabel: "Module 7",
    title: "Corporate Edge",
    subtitle: "Excel in Client Operations",
    badgeIcon: ShieldCheck,
    exploreLabel: "Browse Courses",
    exploreTo: "/courses",
    trainings: [
      { name: "Escalation Management", icon: ShieldCheck },
      { name: "Email & Chat Support", icon: Headphones },
      { name: "SLA & Quality Standards", icon: Award },
      { name: "Cross-Team Coordination", icon: Users },
      { name: "Client Feedback Analysis", icon: BarChart3 },
    ],
  },
  {
    id: "growth-leader",
    moduleLabel: "Module 8",
    title: "Growth Leader",
    subtitle: "Scale Into Team Leadership",
    badgeIcon: Rocket,
    exploreLabel: "Explore Growth Leader",
    exploreTo: "/courses/business-expert",
    trainings: [
      { name: "Team Target Planning", icon: Target },
      { name: "Junior Mentor Coaching", icon: Users },
      { name: "Revenue Growth Strategy", icon: TrendingUp },
      { name: "Executive Presentations", icon: Rocket },
      { name: "Placement & Career Launch", icon: Trophy },
    ],
  },
];

function WaveBand({ reverse = false }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-6 w-full overflow-hidden bg-transparent"
    >
      <div
        className={`absolute inset-x-[-8%] top-1 h-5 rounded-full opacity-55 blur-md ${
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

function ModuleVisual({ id }) {
  if (id === "skill-hub" || id === "crm-automation") {
    return (
      <div className="my-4 flex h-32 w-full items-center justify-center rounded-xl bg-transparent p-3 transition-colors duration-300 group-hover:bg-[#141B2D]">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-transparent p-2 transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#1A2338] group-hover:shadow-sm">
            <div className="relative flex h-16 w-24 items-end justify-center gap-1.5 rounded-t-md border-4 border-[#10234B] bg-[#EAF0FF] pb-2">
              <span className="h-4 w-2.5 rounded-t-xs bg-[#8DB9F0] transition-colors duration-300 group-hover:bg-[#FF5A4E]" />
              <span className="h-7 w-2.5 rounded-t-xs bg-[#8DB9F0]" />
              <span className="h-10 w-2.5 rounded-t-xs bg-[#FF5A4E]" />
              <span className="h-12 w-2.5 rounded-t-xs bg-[#F5B69E] transition-colors duration-300 group-hover:bg-[#FF5A4E]" />
              <TrendingUp className="absolute -right-2 -top-4 text-[#FF8A21]" size={28} strokeWidth={3} />
            </div>
            <div className="mx-auto h-2 w-28 rounded-b-full bg-[#10234B]" />
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-transparent text-[#FF5A4E] transition-all duration-500 group-hover:rotate-45 group-hover:bg-[#1A2338] group-hover:shadow-xs">
            <BarChart3 size={18} />
          </div>
        </div>
      </div>
    );
  }

  if (id === "great-vibe" || id === "corporate-edge" || id === "growth-leader") {
    return (
      <div className="my-4 flex h-32 w-full items-center justify-center rounded-xl bg-transparent p-3 transition-colors duration-300 group-hover:bg-[#141B2D]">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-transparent transition-all duration-300 group-hover:scale-105 group-hover:bg-[#8DB9F0]/15">
          <div className="flex items-end -space-x-2">
            <div className="flex flex-col items-center">
              <span className="h-5 w-5 rounded-full bg-[#8DB9F0]" />
              <span className="mt-1 h-8 w-7 rounded-t-full bg-[#8DB9F0]" />
            </div>
            <div className="z-10 flex flex-col items-center">
              <span className="h-6 w-6 rounded-full bg-[#FF5A4E]" />
              <span className="mt-1 h-10 w-9 rounded-t-full bg-[#FF5A4E]" />
            </div>
            <div className="flex flex-col items-center">
              <span className="h-5 w-5 rounded-full bg-[#F5B69E]" />
              <span className="mt-1 h-8 w-7 rounded-t-full bg-[#F5B69E]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="my-4 flex h-32 w-full items-center justify-center rounded-xl bg-transparent p-3 transition-colors duration-300 group-hover:bg-[#141B2D]">
      <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-transparent transition-all duration-300 group-hover:scale-105 group-hover:bg-[#8DB9F0]/15">
        <span className="absolute top-2 h-3 w-10 rounded-t-lg border-x-4 border-t-4 border-[#10234B]" />
        <span className="mt-4 flex h-12 w-20 items-center justify-center rounded-lg border-[3px] border-[#10234B] bg-[#10234B] shadow-md">
          <span className="h-3 w-4 rounded-sm bg-[#FF8A21]" />
        </span>
      </div>
    </div>
  );
}

function Courses() {
  const [expandedModule, setExpandedModule] = useState("alpha");
  const [showAllModules, setShowAllModules] = useState(false);
  const [heroImgSrc, setHeroImgSrc] = useState(HERO_TRAINING_IMAGE);

  const toggleModule = (id) => {
    setExpandedModule((prev) => (prev === id ? null : id));
  };

  return (
    <main className="site-page overflow-hidden bg-[#07152F] text-[#F4F1EA]" role="main">
      <section className="relative isolate overflow-hidden bg-[#07152F] px-5 py-3 md:px-10 md:py-4">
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

        <div className="relative mx-auto max-w-[1380px] overflow-hidden rounded-[30px] border border-[#8DB9F0]/35 bg-[#07152F] px-6 py-4 shadow-[0_20px_50px_rgba(0,0,0,0.35)] md:px-10 md:py-5">
          <div className="relative z-10 grid items-center gap-6 lg:grid-cols-12">
            <div className="space-y-3.5 lg:col-span-6">
              <span className="inline-block rounded-full bg-[#E9E8F8] px-4 py-1 text-xs font-black tracking-wide text-[#10234B] shadow-sm">
                Our Training Programs
              </span>

              <h1 className="max-w-2xl text-3xl font-black leading-[1.08] tracking-tight text-[#F4F1EA] sm:text-4xl md:text-[42px]">
                Learn In-Demand Skills <span className="text-[#FF8A70]">with Expert Training</span>
              </h1>

              <p className="max-w-xl text-sm leading-6 text-[#E9E8F8]/85">
                Choose from our industry-focused modules and get hands-on
                training in the most in-demand skills.
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {HERO_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-2 rounded-xl border border-white/15 bg-[#07152F]/65 px-3 py-2 text-xs font-bold text-[#F4F1EA]"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FF665D]/15 text-[#FF8A70]">
                        <Icon size={15} />
                      </span>
                      <span className="leading-tight">{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-white/20 shadow-xl">
                <img
                  src={heroImgSrc}
                  onError={() => {
                    if (heroImgSrc !== FALLBACK_HERO_IMAGE) {
                      setHeroImgSrc(FALLBACK_HERO_IMAGE);
                    }
                  }}
                  alt="Skill Up training and support specialists"
                  className="h-48 w-full object-cover object-[68%_top] sm:h-56 lg:h-[260px]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07152F]/35 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <WaveBand />

      {/* 2. OUR TRAINING MODULES */}
      <section className="bg-[#F4F5FF] px-5 py-9 text-[#10234B] md:px-10 md:py-11">
        <div className="mx-auto max-w-[1380px]">
          <div className="text-center">
            <h2 className="text-3xl font-black text-[#10234B] sm:text-4xl">
              Our Training <span className="text-[#FF5A4E]">Modules</span>
            </h2>
            <p className="mt-1.5 text-sm font-medium text-[#263B68]">
              Select a module to explore its courses
            </p>
            <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-gradient-to-r from-[#FF5A4E] to-[#F5B69E]" />
          </div>

          <div className="mt-6 grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {(showAllModules
              ? TRAINING_MODULES
              : TRAINING_MODULES.slice(0, 4)
            ).map((mod) => {
              const BadgeIcon = mod.badgeIcon;
              const isExpanded = expandedModule === mod.id;

              return (
                <div
                  key={mod.id}
                  className={`group flex min-h-[270px] flex-col justify-between rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-5 ${
                    isExpanded
                      ? "border-[#FF8A70] bg-white shadow-lg shadow-[#FF5A4E]/15"
                      : "border-[#D9DFF2] bg-white shadow-md"
                  }`}
                >
                  <div>
                    {/* Top Module Pill + Collapse Toggle */}
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#10234B] px-3.5 py-1 text-xs font-black text-white">
                        {mod.moduleLabel}
                      </span>

                      <button
                        type="button"
                        onClick={() => toggleModule(mod.id)}
                        aria-expanded={isExpanded}
                        aria-label={`Toggle ${mod.title} module details`}
                        className="rounded-lg p-1.5 text-[#10234B] transition-colors duration-200 hover:bg-[#FF5A4E] hover:text-white"
                      >
                        {isExpanded ? (
                          <ChevronUp size={17} />
                        ) : (
                          <ChevronDown size={17} />
                        )}
                      </button>
                    </div>

                    {/* Header Icon + Title + Subtitle */}
                    <div
                      onClick={() => toggleModule(mod.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          toggleModule(mod.id);
                        }
                      }}
                      className="mt-4 flex cursor-pointer items-start gap-3.5"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#10234B] text-white transition-all duration-300 group-hover:scale-105">
                        <BadgeIcon size={22} />
                      </div>
                      <div>
                        <h3 className="text-xl font-black text-[#10234B]">
                          {mod.title}
                        </h3>
                        <p className="mt-0.5 text-xs font-medium text-[#263B68]">
                          {mod.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Expanded Trainings List or Visual Illustration */}
                    {isExpanded ? (
                      <div className="mt-4 pt-3.5">
                        <p className="rounded-md bg-[#E4EAFB] px-2 py-1 text-xs font-extrabold text-[#10234B]">
                          Trainings Included:
                        </p>

                        <ul className="mt-2 space-y-0.5">
                          {mod.trainings.map((item) => {
                            const ItemIcon = item.icon;
                            return (
                              <li
                                key={item.name}
                                className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-xs font-semibold text-[#10234B] transition-all duration-200 hover:translate-x-1 hover:bg-[#EEF1FC] hover:text-[#D94E47]"
                              >
                                <ItemIcon
                                  size={16}
                                  className="shrink-0 text-[#D94E47]"
                                />
                                <span>{item.name}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ) : (
                      <div
                        onClick={() => toggleModule(mod.id)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            toggleModule(mod.id);
                          }
                        }}
                        className="cursor-pointer"
                      >
                        <ModuleVisual id={mod.id} />
                      </div>
                    )}
                  </div>

                  {/* Bottom CTA Button */}
                  <div className="mt-5">
                    <Link
                      to={mod.exploreTo}
                      className={`group/btn flex w-full items-center justify-center gap-1.5 rounded-full border py-2.5 text-xs font-extrabold transition-all duration-300 ${
                        isExpanded
                          ? "border-[#FF5A4E] bg-gradient-to-r from-[#FF665D] to-[#FF8A70] text-[#10234B] shadow-md shadow-[#FF5A4E]/25 hover:-translate-y-0.5"
                          : "border-[#10234B]/40 bg-white text-[#10234B] hover:-translate-y-0.5 hover:border-[#FF5A4E] hover:bg-[#FF665D] hover:text-[#10234B]"
                      }`}
                    >
                      <span>{mod.exploreLabel}</span>
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-300 group-hover/btn:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-5 text-center">
            <button
              type="button"
              onClick={() => setShowAllModules((visible) => !visible)}
              aria-expanded={showAllModules}
              className="rounded-full border border-[#10234B]/25 px-5 py-2 text-sm font-bold text-[#10234B] transition hover:border-[#FF5A4E] hover:bg-white"
            >
              {showAllModules ? "Show featured modules" : "View all 8 modules"}
            </button>
          </div>
        </div>
      </section>

    </main>
  );
}

export default Courses;