import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  IndianRupee,
  MapPin,
  Sparkles,
} from "lucide-react";
import { internshipsData, placementsData } from "../data/platformData";

const HERO_INTERNSHIP_IMAGE = "/skillup-hero-office-background.jpg";
const HERO_PLACEMENT_IMAGE = "/skillup-hero-office-background.jpg";
const PLACEMENT_ROADMAP_IMAGE = "/skillup-hero-office-background.jpg";

const PLACEMENT_STEPS = [
  {
    step: "1",
    title: "Complete Your Training",
    desc: "Build practical skills through guided modules and real scenarios.",
  },
  {
    step: "2",
    title: "Attend Mock Interviews",
    desc: "Practice communication, role-plays, and interview readiness.",
  },
  {
    step: "3",
    title: "Get Placement Support",
    desc: "Match with verified roles and prepare for hiring rounds.",
  },
  {
    step: "4",
    title: "Start Your Career",
    desc: "Step into your new role with confidence and mentor backing.",
  },
];

const HIRING_PARTNERS = [
  "TATA",
  "Accenture",
  "Infosys",
  "Wipro",
  "TCS",
  "Tech Mahindra",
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

function InternshipsAndPlacements({ mode = "internship" }) {
  const isPlacement = mode === "placement";
  const list = isPlacement ? placementsData : internshipsData;
  const basePath = isPlacement ? "/placements" : "/internships";

  const typingPhrases = isPlacement
    ? [
        "From Training to Employment",
        "Placement Opportunities",
        "Hiring Partner Roles",
      ]
    : [
        "Internship Openings",
        "Hands-On Skill Experience",
        "Real Team Exposure",
      ];

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [visibleWordCount, setVisibleWordCount] = useState(1);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [heroImg, setHeroImg] = useState(
    isPlacement ? HERO_PLACEMENT_IMAGE : HERO_INTERNSHIP_IMAGE
  );
  const roadmapImg = PLACEMENT_ROADMAP_IMAGE;

  useEffect(() => {
    setPhraseIndex(0);
    setVisibleWordCount(1);
    setIsDeleting(false);
    setIsPaused(false);
    setHeroImg(isPlacement ? HERO_PLACEMENT_IMAGE : HERO_INTERNSHIP_IMAGE);
  }, [mode, isPlacement]);

  const currentWords = typingPhrases[phraseIndex].split(" ");

  // Word-by-word typing automation with active newly typed word highlight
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
          setPhraseIndex((prev) => (prev + 1) % typingPhrases.length);
          setVisibleWordCount(1);
        }
      },
      isPaused ? 1200 : isDeleting ? 95 : 165
    );

    return () => clearTimeout(timer);
  }, [
    visibleWordCount,
    isDeleting,
    isPaused,
    phraseIndex,
    currentWords.length,
    typingPhrases.length,
  ]);

  return (
    <main className="site-page min-h-screen overflow-hidden bg-[#141B2D] text-[#F4F1EA]" role="main">
      {/* GLOWING HERO BANNER */}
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
          <div className="relative z-10 grid items-center gap-7 lg:grid-cols-12">
            <div className="space-y-3.5 lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-transparent px-4 py-1 text-xs font-black tracking-wide text-[#F5B69E] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E9E8F8] hover:text-[#141B2D]">
                <Sparkles size={13} />
                {isPlacement ? "Career & Placement" : "Internships"}
              </span>

              <h1 className="min-h-[3.8rem] text-2xl font-black leading-tight tracking-tight text-[#F4F1EA] sm:min-h-[4.5rem] sm:text-3xl md:text-[40px]">
                {currentWords.slice(0, visibleWordCount).map((word, idx) => {
                  const isActiveTypedWord =
                    !isDeleting && !isPaused && idx === visibleWordCount - 1;
                  return (
                    <span
                      key={`${mode}-${phraseIndex}-${idx}`}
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
                {isPlacement
                  ? "Structured placement roadmap, mock interview practice, and direct access to verified hiring openings."
                  : "Practical internship openings where you can build real skills, work on live tasks, and grow your profile."}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="group relative overflow-hidden rounded-2xl bg-[#1A2338] shadow-xl transition-all duration-300 hover:shadow-2xl">
                <img
                  src={heroImg}
                  alt={
                    isPlacement
                      ? "Career guidance and placement mentorship"
                      : "Internship team collaboration"
                  }
                  className="aspect-[16/10] w-full object-cover object-center brightness-95 contrast-105 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141B2D]/70 via-[#141B2D]/15 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <WaveBand />

      {/* PLACEMENT PROCESS & STATS (ONLY ON PLACEMENTS PAGE) */}
      {isPlacement && (
        <>
          <section className="bg-transparent px-5 py-12 transition-colors duration-300 hover:bg-[#1A2338]/35 md:px-10 md:py-14">
            <div className="mx-auto max-w-[1380px]">
              <div className="grid items-center gap-8 rounded-3xl bg-transparent p-6 transition-all duration-300 hover:bg-[#1A2338]/85 hover:shadow-xl md:p-8 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <span className="inline-block rounded-full bg-transparent px-3.5 py-1 text-xs font-black text-[#F5B69E] transition-colors duration-300 hover:bg-[#E9E8F8] hover:text-[#141B2D]">
                    4-Step Roadmap
                  </span>
                  <h2 className="mt-3 text-2xl font-black text-[#F4F1EA] sm:text-3xl md:text-4xl">
                    Our Placement{" "}
                    <span className="text-[#FF5A4E]">Process</span>
                  </h2>
                  <p className="mt-1.5 text-sm text-[#8DB9F0]">
                    Simple 4-step path to move from learning to job readiness.
                  </p>

                  <div className="mt-6 space-y-3.5">
                    {PLACEMENT_STEPS.map((item) => (
                      <div
                        key={item.step}
                        className="group flex items-start gap-3.5 rounded-2xl bg-transparent p-4 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#26334D] hover:shadow-lg"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FF5A4E] text-sm font-black text-[#141B2D] shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#F5B69E]">
                          {item.step}
                        </span>
                        <div>
                          <h3 className="text-sm font-extrabold text-[#F4F1EA] transition-colors duration-200 group-hover:text-[#F5B69E] sm:text-base">
                            {item.title}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#E9E8F8]/75 sm:text-sm">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="group relative overflow-hidden rounded-2xl bg-[#1A2338] shadow-lg transition-all duration-300 hover:shadow-xl">
                    <img
                      src={roadmapImg}
                      alt="Placement training and interview coaching session"
                      className="aspect-[4/3] w-full object-cover object-center brightness-95 contrast-105 transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141B2D]/65 via-transparent to-transparent" />
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-col items-center justify-between gap-5 rounded-3xl bg-transparent p-6 transition-all duration-300 hover:bg-[#1A2338] hover:shadow-lg md:flex-row md:px-8">
                <div className="flex items-center gap-4">
                  <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-transparent text-[#FF5A4E] transition-colors duration-300 hover:bg-[#FF5A4E]/15">
                    <Award size={28} />
                  </span>
                  <div>
                    <p className="text-xl font-black text-[#F4F1EA] sm:text-2xl">
                      8,000+{" "}
                      <span className="text-[#FF5A4E]">Students Placed</span>
                    </p>
                    <p className="text-xs font-semibold text-[#8DB9F0] sm:text-sm">
                      in Top Companies across support, sales &amp; operations
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 md:justify-end">
                  {HIRING_PARTNERS.map((partner) => (
                    <span
                      key={partner}
                      className="rounded-xl bg-transparent px-4 py-2 text-xs font-black tracking-wide text-[#F4F1EA] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E9E8F8] hover:text-[#141B2D]"
                    >
                      {partner}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <WaveBand reverse />
        </>
      )}

      {/* OPENINGS LIST */}
      <section className="bg-transparent px-5 pt-10 pb-20 transition-colors duration-300 hover:bg-[#1A2338]/30 md:px-10">
        <div className="mx-auto max-w-[1380px]">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="inline-block rounded-full bg-transparent px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#F5B69E] transition-colors duration-300 hover:bg-[#8DB9F0]/15">
                {isPlacement ? "Active Openings" : "Internship Vacancies"}
              </span>
              <h2 className="mt-2.5 text-2xl font-black text-[#F4F1EA] sm:text-3xl md:text-4xl">
                {isPlacement ? "Current Placement" : "Available"}{" "}
                <span className="text-[#FF5A4E]">
                  {isPlacement ? "Roles" : "Internships"}
                </span>
              </h2>
            </div>
            <p className="text-xs font-medium text-[#E9E8F8]/75 sm:text-sm">
              Kisi bhi opening par click karke poori detail dekhein aur apply
              karein.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {list.map((item) => {
              return (
                <div
                  key={item.id}
                  className="group flex flex-col justify-between rounded-3xl bg-transparent p-6 transition-all duration-300 hover:-translate-y-1.5 hover:bg-[#26334D] hover:shadow-xl hover:shadow-[#FF5A4E]/15"
                >
                  <div>
                    <div className="flex items-center gap-4">
                      <span
                        aria-hidden="true"
                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#8DB9F0]/25 bg-[#141B2D] text-[#F5B69E] transition-transform duration-300 group-hover:scale-105"
                      >
                        <Building2 size={24} />
                      </span>
                      <div>
                        <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#F5B69E]">
                          <Building2 size={13} className="text-[#FF5A4E]" />
                          {item.company}
                        </p>
                        <h3 className="mt-0.5 text-xl font-black text-[#F4F1EA] transition-colors duration-200 group-hover:text-[#F5B69E]">
                          {item.jobTitle}
                        </h3>
                        <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-[#8DB9F0]">
                          <Briefcase size={12} className="text-[#FF5A4E]" />
                          Role: {item.role}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-6 text-[#E9E8F8]/80">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-3 text-xs font-bold text-[#F4F1EA]">
                      <span className="inline-flex items-center gap-1.5 rounded-xl bg-transparent px-3.5 py-2 transition-colors duration-200 group-hover:bg-[#141B2D]">
                        <MapPin size={13} className="text-[#FF5A4E]" />
                        {item.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-xl bg-transparent px-3.5 py-2 transition-colors duration-200 group-hover:bg-[#141B2D]">
                        <IndianRupee size={13} className="text-[#FF5A4E]" />
                        {item.salary}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between pt-4">
                    <Link
                      to={`${basePath}/${item.id}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF5A4E] px-5 py-2.5 text-xs font-extrabold text-[#141B2D] shadow-md shadow-[#FF5A4E]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F5B69E]"
                    >
                      View Detail &amp; Apply
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

export default InternshipsAndPlacements;