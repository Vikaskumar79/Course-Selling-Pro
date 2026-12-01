import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ExternalLink, Lock, ShieldCheck } from "lucide-react";

const privateSocialLinks = [
  {
    platform: "Private Community Channel",
    handle: "@skillup.innercircle",
    url: "https://instagram.com",
  },
  {
    platform: "Member Updates & Alerts",
    handle: "Verified Member Feed",
    url: "https://youtube.com",
  },
  {
    platform: "Exclusive Resource Group",
    handle: "Allowed Learners Only",
    url: "https://linkedin.com",
  },
];

const LOCKED_TYPING_WORDS = [
  "Via Allowed Link Only",
  "Private Member Access",
  "Invite-Only Channels",
];

const UNLOCKED_TYPING_WORDS = [
  "Private Community Links",
  "Inner Circle Channels",
  "Exclusive Member Feed",
];

function FollowUs() {
  const [searchParams] = useSearchParams();
  const [isAllowed, setIsAllowed] = useState(false);

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [visibleWordCount, setVisibleWordCount] = useState(1);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const words = isAllowed ? UNLOCKED_TYPING_WORDS : LOCKED_TYPING_WORDS;
  const currentWords = words[phraseIndex % words.length].split(" ");

  useEffect(() => {
    const tokenParam = searchParams.get("access");
    const savedAllow = localStorage.getItem("sa_allowed_follow");

    if (tokenParam === "allowed" || savedAllow === "true") {
      localStorage.setItem("sa_allowed_follow", "true");
      setIsAllowed(true);
    } else {
      setIsAllowed(false);
    }
  }, [searchParams]);

  useEffect(() => {
    setPhraseIndex(0);
    setVisibleWordCount(1);
    setIsDeleting(false);
    setIsPaused(false);
  }, [isAllowed]);

  // Word-by-word typing animation with active newly typed word highlight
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
          setPhraseIndex((prev) => (prev + 1) % words.length);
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
    words.length,
  ]);

  return (
    <main className="site-page relative isolate min-h-screen overflow-hidden bg-[#141B2D] px-5 pt-14 pb-20 text-[#F4F1EA] md:px-10 md:pt-20" role="main">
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

      <div className="mx-auto max-w-3xl">
        {!isAllowed ? (
          <div className="group rounded-3xl border border-[#8DB9F0]/35 bg-[#1A2338] p-8 text-center shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5A4E]">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#FF5A4E]/50 bg-[#FF5A4E]/15 text-[#FF5A4E] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#FF5A4E] group-hover:text-[#141B2D]">
              <Lock size={26} />
            </div>
            <h1 className="mt-4 min-h-[4.2rem] text-2xl font-black text-[#F4F1EA] sm:text-3xl">
              Restricted <span className="text-[#FF5A4E]">Access</span>{" "}
              <span className="mt-1 block text-xl font-extrabold sm:text-2xl">
                {currentWords.slice(0, visibleWordCount).map((word, idx) => {
                  const isActiveWord =
                    !isDeleting && !isPaused && idx === visibleWordCount - 1;
                  return (
                    <span
                      key={`${phraseIndex}-${idx}`}
                      className={`mr-1.5 inline-block transition-all duration-200 ${
                        isActiveWord
                          ? "scale-105 text-[#FF5A4E]"
                          : "text-[#F5B69E]"
                      }`}
                    >
                      {word}
                    </span>
                  );
                })}
                <span className="ml-0.5 inline-block animate-pulse font-black text-[#FF5A4E]">
                  |
                </span>
              </span>
            </h1>
            <p className="mx-auto mt-2.5 max-w-md text-sm leading-6 text-[#E9E8F8]/80">
              Yeh Follow Us page sirf un users ke liye visible hai jinko via
              link allow kiya gaya hai.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/follow-us?access=allowed"
                className="rounded-xl bg-[#FF5A4E] px-4 py-2.5 text-xs font-extrabold text-[#141B2D] shadow-md shadow-[#FF5A4E]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F5B69E]"
              >
                Simulate Allowed Link (?access=allowed)
              </Link>
              <Link
                to="/"
                className="rounded-xl border border-[#8DB9F0]/45 bg-[#141B2D] px-4 py-2.5 text-xs font-bold text-[#F4F1EA] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF5A4E] hover:bg-[#E9E8F8] hover:text-[#141B2D]"
              >
                Back to Home
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-5 rounded-3xl border border-[#8DB9F0]/35 bg-[#1A2338] p-6 shadow-2xl transition-all duration-300 hover:border-[#FF5A4E]/70 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8DB9F0]/50 bg-[#E9E8F8] px-3.5 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#141B2D]">
                  <ShieldCheck size={15} className="text-[#FF5A4E]" />
                  Allowed User Access
                </span>
                <h1 className="mt-2.5 text-2xl font-black text-[#F4F1EA] sm:text-3xl">
                  Follow Us —{" "}
                  <span className="inline-flex flex-wrap items-center">
                    {currentWords.slice(0, visibleWordCount).map((word, idx) => {
                      const isActiveWord =
                        !isDeleting && !isPaused && idx === visibleWordCount - 1;
                      return (
                        <span
                          key={`${phraseIndex}-${idx}`}
                          className={`mr-1.5 inline-block transition-all duration-200 ${
                            isActiveWord
                              ? "scale-105 text-[#FF5A4E]"
                              : "text-[#F5B69E]"
                          }`}
                        >
                          {word}
                        </span>
                      );
                    })}
                    <span className="ml-0.5 inline-block animate-pulse font-black text-[#FF5A4E]">
                      |
                    </span>
                  </span>
                </h1>
              </div>

              <button
                type="button"
                onClick={() => {
                  localStorage.removeItem("sa_allowed_follow");
                  setIsAllowed(false);
                }}
                className="shrink-0 rounded-xl border border-[#8DB9F0]/40 bg-[#141B2D] px-3.5 py-2 text-xs font-bold text-[#F4F1EA] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF5A4E] hover:bg-[#FF5A4E] hover:text-[#141B2D]"
              >
                Lock View
              </button>
            </div>

            <div className="space-y-3">
              {privateSocialLinks.map((item) => (
                <a
                  key={item.platform}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[#8DB9F0]/30 bg-[#141B2D] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5A4E] hover:bg-[#26334D] hover:shadow-lg"
                >
                  <div>
                    <p className="text-sm font-extrabold text-[#F4F1EA] transition-colors group-hover:text-[#F5B69E]">
                      {item.platform}
                    </p>
                    <p className="text-xs text-[#8DB9F0]">{item.handle}</p>
                  </div>
                  <ExternalLink
                    size={16}
                    className="text-[#8DB9F0] transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[#FF5A4E]"
                  />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default FollowUs;