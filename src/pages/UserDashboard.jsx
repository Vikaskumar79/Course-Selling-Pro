import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  BookOpen,
  Briefcase,
  Compass,
  ExternalLink,
  KeyRound,
  LogOut,
  Share2,
  UserCheck,
} from "lucide-react";
import {
  coursesData,
  internshipsData,
  placementsData,
} from "../data/platformData";

const dashboardSocialLinks = [
  { label: "Join Student WhatsApp / Community", url: "https://whatsapp.com" },
  { label: "Follow Instagram Updates", url: "https://instagram.com" },
  { label: "Subscribe YouTube Sessions", url: "https://youtube.com" },
];

const TAB_TYPING_WORDS = {
  "my-courses": ["Enrolled Courses", "Learning Progress", "Course Materials"],
  profile: ["Student Profile", "Account Details", "Personal Info"],
  explore: ["All Courses", "Skill Roadmaps", "New Programs"],
  jobs: ["Job Openings", "Live Internships", "Career Roles"],
  social: ["Community Links", "Social Channels", "Student Groups"],
  password: ["Account Security", "Password Settings", "Update Credentials"],
};

function UserDashboard() {
  const navigate = useNavigate();
  const savedUser = JSON.parse(localStorage.getItem("sa_student_user") || "{}");

  const [activeTab, setActiveTab] = useState("my-courses");
  const [profile, setProfile] = useState({
    name: savedUser.name || "Sandeep Learner",
    mobile: savedUser.mobile || "+91 98765 43210",
    email: savedUser.email || "learner@skillup.in",
  });
  const [passwords, setPasswords] = useState({
    current: "",
    next: "",
    confirm: "",
  });
  const [statusMessage, setStatusMessage] = useState("");

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [visibleWordCount, setVisibleWordCount] = useState(1);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const enrolledCourses = coursesData.slice(0, 2);
  const currentWords = (
    TAB_TYPING_WORDS[activeTab] || ["Student Hub"]
  )[phraseIndex].split(" ");

  useEffect(() => {
    setPhraseIndex(0);
    setVisibleWordCount(1);
    setIsDeleting(false);
    setIsPaused(false);
  }, [activeTab]);

  // Word-by-word typing automation with active newly typed word color highlight
  useEffect(() => {
    const words = TAB_TYPING_WORDS[activeTab] || ["Student Hub"];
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
    activeTab,
    currentWords.length,
  ]);

  const handleProfileSave = (e) => {
    e.preventDefault();
    try {
      localStorage.setItem("sa_student_user", JSON.stringify(profile));
      setStatusMessage(
        "Profile saved in this browser only. It has not been synced to a server."
      );
    } catch {
      setStatusMessage(
        "Profile could not be saved in this browser. Check storage availability."
      );
    }
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (passwords.next !== passwords.confirm) {
      setStatusMessage("New password and confirm password do not match.");
      return;
    }
    setStatusMessage(
      "Password changes are unavailable: no password service is connected. Nothing was changed."
    );
  };

  const handleLogout = () => {
    localStorage.removeItem("sa_student_user");
    navigate("/login");
  };

  const navItems = [
    { id: "my-courses", label: "My Courses", icon: BookOpen },
    { id: "profile", label: "Manage Profile", icon: UserCheck },
    { id: "explore", label: "Explore Courses", icon: Compass },
    { id: "jobs", label: "Job & Internships", icon: Briefcase },
    { id: "social", label: "Social Media Links", icon: Share2 },
    { id: "password", label: "Change Password", icon: KeyRound },
  ];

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
        {/* DASHBOARD HEADER */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#8DB9F0]/35 bg-[#1A2338]/90 p-6 shadow-xl md:p-8">
          <div>
            <span className="inline-block rounded-full border border-[#8DB9F0]/50 bg-[#E9E8F8] px-4 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#141B2D]">
              User Dashboard
            </span>
            <h1 className="mt-3 min-h-[2.6rem] text-2xl font-black text-[#F4F1EA] sm:text-4xl">
              Hi, {profile.name} •{" "}
              <span className="inline-flex flex-wrap items-center">
                {currentWords.slice(0, visibleWordCount).map((word, idx) => {
                  const isActiveWord =
                    !isDeleting && !isPaused && idx === visibleWordCount - 1;
                  return (
                    <span
                      key={`${activeTab}-${phraseIndex}-${idx}`}
                      className={`mr-2 inline-block transition-all duration-200 ${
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
            <p className="mt-1 text-xs font-semibold text-[#8DB9F0] sm:text-sm">
              {profile.email}
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-xl border border-[#FF5A4E]/50 bg-[#FF5A4E]/15 px-4 py-2.5 text-xs font-extrabold text-[#F5B69E] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF5A4E] hover:bg-[#FF5A4E] hover:text-[#141B2D] hover:shadow-lg"
          >
            <LogOut size={15} />
            Logout
          </button>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* SIDEBAR TABS */}
          <aside className="space-y-2.5 lg:col-span-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setStatusMessage("");
                  }}
                  className={`group flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm transition-all duration-300 hover:-translate-y-0.5 ${
                    active
                      ? "border-[#FF5A4E] bg-[#E9E8F8] font-black text-[#141B2D] shadow-lg shadow-[#FF5A4E]/15"
                      : "border-[#8DB9F0]/30 bg-[#1A2338] font-bold text-[#F4F1EA] hover:border-[#FF5A4E] hover:bg-[#26334D] hover:text-[#F5B69E]"
                  }`}
                >
                  <Icon
                    size={17}
                    className={`transition-transform duration-300 group-hover:scale-110 ${
                      active ? "text-[#FF5A4E]" : "text-[#8DB9F0]"
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </aside>

          {/* MAIN CONTENT */}
          <div className="lg:col-span-9">
            <div className="rounded-3xl border border-[#8DB9F0]/35 bg-[#1A2338] p-6 shadow-2xl transition-all duration-300 hover:border-[#FF5A4E]/60 sm:p-8">
              {statusMessage && (
                <div className="mb-6 rounded-2xl border border-[#FF5A4E]/50 bg-[#141B2D] px-4 py-3 text-xs font-bold text-[#F5B69E]">
                  {statusMessage}
                </div>
              )}

              {/* MY COURSES */}
              {activeTab === "my-courses" && (
                <div>
                  <h2 className="text-xl font-black text-[#F4F1EA] sm:text-2xl">
                    My Enrolled <span className="text-[#FF5A4E]">Courses</span>
                  </h2>
                  <div className="mt-5 grid gap-5 md:grid-cols-2">
                    {enrolledCourses.map((course) => (
                      <div
                        key={course.id}
                        className="group rounded-2xl border border-[#8DB9F0]/30 bg-[#141B2D] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5A4E] hover:bg-[#26334D] hover:shadow-xl"
                      >
                        <div className="flex items-center justify-between text-xs font-extrabold text-[#F5B69E]">
                          <span>{course.sku}</span>
                          <span className="text-[#8DB9F0]">
                            {course.duration}
                          </span>
                        </div>
                        <h3 className="mt-2.5 text-lg font-black text-[#F4F1EA] transition-colors group-hover:text-[#F5B69E]">
                          {course.title}
                        </h3>
                        <p className="mt-1.5 text-xs text-[#E9E8F8]/75">
                          {course.videoFormat} • PDF: {course.pdfName}
                        </p>
                        <Link
                          to={`/courses/${course.id}`}
                          className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FF5A4E] transition-colors hover:text-[#F5B69E] hover:underline"
                        >
                          Open Course Details <ExternalLink size={13} />
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* MANAGE PROFILE */}
              {activeTab === "profile" && (
                <form
                  onSubmit={handleProfileSave}
                  className="max-w-lg space-y-4"
                >
                  <h2 className="text-xl font-black text-[#F4F1EA] sm:text-2xl">
                    Manage <span className="text-[#FF5A4E]">Profile</span>
                  </h2>
                  <div>
                    <label className="block text-xs font-bold text-[#E9E8F8]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) =>
                        setProfile({ ...profile, name: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#8DB9F0]/35 bg-[#141B2D] px-3.5 py-2.5 text-sm text-[#F4F1EA] outline-none transition-colors hover:border-[#F5B69E] focus:border-[#FF5A4E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#E9E8F8]">
                      Mobile No.
                    </label>
                    <input
                      type="tel"
                      value={profile.mobile}
                      onChange={(e) =>
                        setProfile({ ...profile, mobile: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#8DB9F0]/35 bg-[#141B2D] px-3.5 py-2.5 text-sm text-[#F4F1EA] outline-none transition-colors hover:border-[#F5B69E] focus:border-[#FF5A4E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#E9E8F8]">
                      Email
                    </label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) =>
                        setProfile({ ...profile, email: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#8DB9F0]/35 bg-[#141B2D] px-3.5 py-2.5 text-sm text-[#F4F1EA] outline-none transition-colors hover:border-[#F5B69E] focus:border-[#FF5A4E]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#FF5A4E] px-6 py-3 text-xs font-extrabold text-[#141B2D] shadow-md shadow-[#FF5A4E]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F5B69E]"
                  >
                    Save Profile
                  </button>
                </form>
              )}

              {/* EXPLORE COURSES */}
              {activeTab === "explore" && (
                <div>
                  <h2 className="text-xl font-black text-[#F4F1EA] sm:text-2xl">
                    Explore All <span className="text-[#FF5A4E]">Courses</span>
                  </h2>
                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    {coursesData.map((course) => (
                      <div
                        key={course.id}
                        className="group flex items-center justify-between gap-4 rounded-2xl border border-[#8DB9F0]/30 bg-[#141B2D] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5A4E] hover:bg-[#26334D] hover:shadow-lg"
                      >
                        <div>
                          <p className="font-black text-[#F4F1EA] transition-colors group-hover:text-[#F5B69E]">
                            {course.title}
                          </p>
                          <p className="mt-0.5 text-xs text-[#8DB9F0]">
                            {course.duration} •{" "}
                            <span className="font-extrabold text-[#FF5A4E]">
                              ₹{course.price.toLocaleString("en-IN")}
                            </span>
                          </p>
                        </div>
                        <Link
                          to={`/courses/${course.id}`}
                          className="shrink-0 rounded-xl bg-[#FF5A4E] px-4 py-2 text-xs font-extrabold text-[#141B2D] transition-all duration-300 hover:bg-[#F5B69E]"
                        >
                          View
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* JOBS & INTERNSHIPS */}
              {activeTab === "jobs" && (
                <div className="space-y-5">
                  <h2 className="text-xl font-black text-[#F4F1EA] sm:text-2xl">
                    Job &amp; Internship{" "}
                    <span className="text-[#FF5A4E]">Opportunities</span>
                  </h2>
                  <div className="grid gap-4 md:grid-cols-2">
                    {internshipsData.map((job) => (
                      <div
                        key={job.id}
                        className="group rounded-2xl border border-[#8DB9F0]/30 bg-[#141B2D] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5A4E] hover:bg-[#26334D] hover:shadow-lg"
                      >
                        <span className="inline-block rounded-full bg-[#E9E8F8] px-3 py-0.5 text-[11px] font-black uppercase text-[#141B2D]">
                          Internship
                        </span>
                        <h3 className="mt-2.5 font-black text-[#F4F1EA] transition-colors group-hover:text-[#F5B69E]">
                          {job.jobTitle}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#8DB9F0]">
                          {job.company} • {job.location}
                        </p>
                        <Link
                          to={`/internships/${job.id}`}
                          className="mt-3.5 inline-block text-xs font-extrabold text-[#FF5A4E] transition-transform duration-300 group-hover:translate-x-0.5 hover:text-[#F5B69E] hover:underline"
                        >
                          Apply Now →
                        </Link>
                      </div>
                    ))}

                    {placementsData.map((job) => (
                      <div
                        key={job.id}
                        className="group rounded-2xl border border-[#8DB9F0]/30 bg-[#141B2D] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5A4E] hover:bg-[#26334D] hover:shadow-lg"
                      >
                        <span className="inline-block rounded-full border border-[#8DB9F0]/40 bg-[#8DB9F0]/15 px-3 py-0.5 text-[11px] font-black uppercase text-[#8DB9F0]">
                          Job / Placement
                        </span>
                        <h3 className="mt-2.5 font-black text-[#F4F1EA] transition-colors group-hover:text-[#F5B69E]">
                          {job.jobTitle}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#8DB9F0]">
                          {job.company} • {job.salary}
                        </p>
                        <Link
                          to={`/placements/${job.id}`}
                          className="mt-3.5 inline-block text-xs font-extrabold text-[#FF5A4E] transition-transform duration-300 group-hover:translate-x-0.5 hover:text-[#F5B69E] hover:underline"
                        >
                          View &amp; Apply →
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SOCIAL MEDIA FOLLOW / JOIN LINKS */}
              {activeTab === "social" && (
                <div>
                  <h2 className="text-xl font-black text-[#F4F1EA] sm:text-2xl">
                    Social Media Follow /{" "}
                    <span className="text-[#FF5A4E]">Join Links</span>
                  </h2>
                  <div className="mt-5 space-y-3">
                    {dashboardSocialLinks.map((item) => (
                      <a
                        key={item.label}
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between rounded-2xl border border-[#8DB9F0]/30 bg-[#141B2D] p-4 text-sm font-bold text-[#F4F1EA] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF5A4E] hover:bg-[#26334D] hover:text-[#F5B69E] hover:shadow-md"
                      >
                        <span>{item.label}</span>
                        <ExternalLink
                          size={16}
                          className="text-[#8DB9F0] transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[#FF5A4E]"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* CHANGE PASSWORD */}
              {activeTab === "password" && (
                <form
                  onSubmit={handlePasswordChange}
                  className="max-w-md space-y-4"
                >
                  <h2 className="text-xl font-black text-[#F4F1EA] sm:text-2xl">
                    Change <span className="text-[#FF5A4E]">Password</span>
                  </h2>
                  <div>
                    <label className="block text-xs font-bold text-[#E9E8F8]">
                      Current Password
                    </label>
                    <input
                      type="password"
                      required
                      value={passwords.current}
                      onChange={(e) =>
                        setPasswords({ ...passwords, current: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#8DB9F0]/35 bg-[#141B2D] px-3.5 py-2.5 text-sm text-[#F4F1EA] outline-none transition-colors hover:border-[#F5B69E] focus:border-[#FF5A4E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#E9E8F8]">
                      New Password
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={passwords.next}
                      onChange={(e) =>
                        setPasswords({ ...passwords, next: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#8DB9F0]/35 bg-[#141B2D] px-3.5 py-2.5 text-sm text-[#F4F1EA] outline-none transition-colors hover:border-[#F5B69E] focus:border-[#FF5A4E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#E9E8F8]">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={passwords.confirm}
                      onChange={(e) =>
                        setPasswords({ ...passwords, confirm: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#8DB9F0]/35 bg-[#141B2D] px-3.5 py-2.5 text-sm text-[#F4F1EA] outline-none transition-colors hover:border-[#F5B69E] focus:border-[#FF5A4E]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#FF5A4E] px-6 py-3 text-xs font-extrabold text-[#141B2D] shadow-md shadow-[#FF5A4E]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F5B69E]"
                  >
                    Update Password
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default UserDashboard;