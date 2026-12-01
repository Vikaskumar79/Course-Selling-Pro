import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Briefcase,
  Building2,
  FileUp,
  IndianRupee,
  MapPin,
  Send,
} from "lucide-react";
import { internshipsData, placementsData } from "../data/platformData";

function OpportunityDetail({ type = "internship" }) {
  const { id } = useParams();
  const list = type === "placement" ? placementsData : internshipsData;
  const backPath = type === "placement" ? "/placements" : "/internships";

  const job = list.find((item) => item.id === id);


  const typingPhrases =
    type === "placement"
      ? ["Apply for Placement", "Launch Your Career", "Submit Your Profile"]
      : ["Apply for Internship", "Gain Practical Skills", "Submit Your Profile"];

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [visibleWordCount, setVisibleWordCount] = useState(1);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const currentWords = typingPhrases[phraseIndex % typingPhrases.length].split(
    " "
  );

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    qualification: "",
    resumeName: "",
    statusType: "fresher", // "fresher" | "experience"
    experienceDetails: "",
  });
  const [submissionNotice, setSubmissionNotice] = useState(false);

  useEffect(() => {
    setPhraseIndex(0);
    setVisibleWordCount(1);
    setIsDeleting(false);
    setIsPaused(false);
  }, [type]);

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({ ...prev, resumeName: file.name }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmissionNotice(true);
  };

  if (!job) {
    return (
      <main className="site-page min-h-[65vh] px-5 py-16 text-[#F4F1EA] md:px-10" role="main">
        <div className="mx-auto max-w-3xl rounded-3xl border border-[#8DB9F0]/25 bg-[#1A2338] p-8 text-center shadow-xl">
          <h1 className="text-3xl font-black">Opportunity not found</h1>
          <p className="mt-3 text-sm text-[#E9E8F8]/80">
            This listing is not available in the current opportunities data.
          </p>
          <Link
            to={backPath}
            className="mt-6 inline-flex rounded-full bg-[#FF5A4E] px-5 py-3 text-sm font-bold text-[#141B2D]"
          >
            Browse {type === "placement" ? "placements" : "internships"}
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="site-page relative isolate min-h-screen overflow-hidden bg-[#141B2D] px-5 pt-10 pb-20 text-[#F4F1EA] md:px-10 md:pt-12" role="main">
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

      <div className="mx-auto max-w-[1380px]">
        <Link
          to={backPath}
          className="group inline-flex items-center gap-2 rounded-full border border-[#8DB9F0]/45 bg-[#1A2338] px-4 py-2 text-xs font-bold text-[#F4F1EA] transition-all duration-300 hover:-translate-x-0.5 hover:border-[#FF5A4E] hover:bg-[#E9E8F8] hover:text-[#141B2D]"
        >
          <ArrowLeft
            size={15}
            className="text-[#FF5A4E] transition-transform duration-300 group-hover:-translate-x-0.5"
          />
          Back to {type === "placement" ? "Placements" : "Internships"}
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          {/* JOB DETAILS */}
          <div className="space-y-6 lg:col-span-6">
            <div className="group rounded-3xl border border-[#8DB9F0]/35 bg-[#1A2338]/90 p-6 shadow-xl transition-all duration-300 hover:border-[#FF5A4E]/70 hover:bg-[#1A2338] sm:p-8">
              <div className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-[#8DB9F0]/35 bg-[#141B2D] text-[#F5B69E] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#FF5A4E]"
                >
                  <Building2 size={28} />
                </span>
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#F5B69E]">
                    <Building2 size={14} className="text-[#FF5A4E]" />
                    {job.company}
                  </p>
                  <h1 className="mt-1 text-2xl font-black text-[#F4F1EA] sm:text-3xl">
                    {job.jobTitle}
                  </h1>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#8DB9F0]">
                    <Briefcase size={14} className="text-[#FF5A4E]" />
                    Role: {job.role}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#8DB9F0]/30 bg-[#141B2D] p-4 text-xs transition-colors group-hover:border-[#FF5A4E]/50">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#8DB9F0]">
                    <MapPin size={13} className="text-[#FF5A4E]" />
                    Location
                  </span>
                  <p className="mt-1.5 text-sm font-extrabold text-[#F4F1EA]">
                    {job.location}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#8DB9F0]/30 bg-[#141B2D] p-4 text-xs transition-colors group-hover:border-[#FF5A4E]/50">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#8DB9F0]">
                    <IndianRupee size={13} className="text-[#FF5A4E]" />
                    Salary / Stipend
                  </span>
                  <p className="mt-1.5 text-sm font-extrabold text-[#F5B69E]">
                    {job.salary}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-4 text-sm leading-7 text-[#E9E8F8]/80">
                <div>
                  <h2 className="font-black text-[#F4F1EA]">Job Description</h2>
                  <p className="mt-1 text-[#E9E8F8]/80">{job.description}</p>
                </div>
                <div>
                  <h2 className="font-black text-[#F4F1EA]">About Company</h2>
                  <p className="mt-1 text-[#E9E8F8]/80">{job.about}</p>
                </div>
              </div>
            </div>
          </div>

          {/* APPLICATION FORM */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-3xl border border-[#8DB9F0]/35 bg-[#1A2338] p-6 shadow-2xl transition-all duration-300 hover:border-[#FF5A4E]/70 sm:p-8"
            >
              <div>
                <span className="inline-block rounded-full border border-[#8DB9F0]/50 bg-[#E9E8F8] px-3.5 py-1 text-[11px] font-black uppercase tracking-[0.18em] text-[#141B2D]">
                  Quick Application
                </span>
                <h2 className="mt-2.5 min-h-[2.2rem] text-2xl font-black text-[#F4F1EA]">
                  Application Form —{" "}
                  <span className="block text-lg font-extrabold sm:inline">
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
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#E9E8F8]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-[#8DB9F0]/35 bg-[#141B2D] px-3.5 py-2.5 text-sm text-[#F4F1EA] outline-none transition-colors placeholder:text-[#E9E8F8]/45 hover:border-[#F5B69E] focus:border-[#FF5A4E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#E9E8F8]">
                    Mobile No.
                  </label>
                  <input
                    type="tel"
                    name="mobile"
                    required
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="mt-1.5 w-full rounded-xl border border-[#8DB9F0]/35 bg-[#141B2D] px-3.5 py-2.5 text-sm text-[#F4F1EA] outline-none transition-colors placeholder:text-[#E9E8F8]/45 hover:border-[#F5B69E] focus:border-[#FF5A4E]"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#E9E8F8]">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#8DB9F0]/35 bg-[#141B2D] px-3.5 py-2.5 text-sm text-[#F4F1EA] outline-none transition-colors placeholder:text-[#E9E8F8]/45 hover:border-[#F5B69E] focus:border-[#FF5A4E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#E9E8F8]">
                    Qualification
                  </label>
                  <input
                    type="text"
                    name="qualification"
                    required
                    value={formData.qualification}
                    onChange={handleChange}
                    placeholder="e.g. B.Tech, BCA, B.Com"
                    className="mt-1.5 w-full rounded-xl border border-[#8DB9F0]/35 bg-[#141B2D] px-3.5 py-2.5 text-sm text-[#F4F1EA] outline-none transition-colors placeholder:text-[#E9E8F8]/45 hover:border-[#F5B69E] focus:border-[#FF5A4E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#E9E8F8]">
                  Resume Upload
                </label>
                <label className="mt-1.5 flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-[#8DB9F0]/45 bg-[#141B2D] px-4 py-3 text-xs text-[#E9E8F8]/80 transition-all duration-300 hover:border-[#FF5A4E] hover:bg-[#26334D]">
                  <span className="inline-flex items-center gap-2 font-medium">
                    <FileUp size={16} className="text-[#FF5A4E]" />
                    {formData.resumeName || "Choose PDF / DOC resume file"}
                  </span>
                  <span className="font-extrabold text-[#F5B69E]">Browse</span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              {/* FRESHER / EXPERIENCE CHECKBOXES */}
              <div className="flex flex-wrap items-center gap-4 pt-1 text-sm">
                <label
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 transition-all ${
                    formData.statusType === "fresher"
                      ? "border-[#FF5A4E] bg-[#E9E8F8] text-[#141B2D]"
                      : "border-[#8DB9F0]/35 bg-[#141B2D] text-[#F4F1EA] hover:border-[#F5B69E]"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={formData.statusType === "fresher"}
                    onChange={() =>
                      setFormData((prev) => ({
                        ...prev,
                        statusType: "fresher",
                        experienceDetails: "",
                      }))
                    }
                    className="h-4 w-4 accent-[#FF5A4E]"
                  />
                  <span className="font-bold">Fresher</span>
                </label>

                <label
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 transition-all ${
                    formData.statusType === "experience"
                      ? "border-[#FF5A4E] bg-[#E9E8F8] text-[#141B2D]"
                      : "border-[#8DB9F0]/35 bg-[#141B2D] text-[#F4F1EA] hover:border-[#F5B69E]"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={formData.statusType === "experience"}
                    onChange={() =>
                      setFormData((prev) => ({
                        ...prev,
                        statusType: "experience",
                      }))
                    }
                    className="h-4 w-4 accent-[#FF5A4E]"
                  />
                  <span className="font-bold">Experience</span>
                </label>
              </div>

              {formData.statusType === "experience" && (
                <div>
                  <label className="block text-xs font-bold text-[#E9E8F8]">
                    Experience Details
                  </label>
                  <textarea
                    name="experienceDetails"
                    rows={3}
                    value={formData.experienceDetails}
                    onChange={handleChange}
                    placeholder="Company name, role, duration, and key work..."
                    className="mt-1.5 w-full rounded-xl border border-[#8DB9F0]/35 bg-[#141B2D] px-3.5 py-2.5 text-sm text-[#F4F1EA] outline-none transition-colors placeholder:text-[#E9E8F8]/45 hover:border-[#F5B69E] focus:border-[#FF5A4E]"
                  />
                </div>
              )}

              <button
                type="submit"
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5A4E] py-3.5 text-sm font-extrabold text-[#141B2D] shadow-lg shadow-[#FF5A4E]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F5B69E]"
              >
                <Send size={16} />
                Submit Application
              </button>

              {submissionNotice && (
                <div role="status" className="rounded-xl border border-[#FF5A4E]/50 bg-[#141B2D] p-3.5 text-xs font-semibold text-[#F5B69E]">
                  Your application was not sent. This site has no application service connected, and the selected resume has not been uploaded.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}

export default OpportunityDetail;