import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Award,
  Bell,
  BookOpen,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Download,
  GraduationCap,
  Search,
  Settings,
  Sparkles,
  UserRound,
} from "lucide-react";
import DashboardLayout from "../components/DashboardLayout";
import { coursesData } from "../data/platformData";

const navigation = [
  { id: "overview", label: "Overview", icon: GraduationCap },
  { id: "courses", label: "My courses", icon: BookOpen },
  { id: "activity", label: "Learning activity", icon: Clock3 },
  { id: "certificates", label: "Certificates", icon: Award },
  { id: "profile", label: "Profile preview", icon: UserRound },
  { id: "settings", label: "Account settings", icon: Settings },
];

const enrolledCourses = [
  { courseId: "digital-skills-hub", progress: 68, next: "Campaign analytics" },
  { courseId: "personal-branding-hub", progress: 34, next: "Build a content plan" },
  { courseId: "iconic", progress: 92, next: "Final speaking drill" },
];

const activityItems = [
  { title: "Completed: Audience research basics", detail: "Digital Skills Hub", time: "Today · 10:20 AM", value: 15 },
  { title: "Watched: Story hooks that work", detail: "Personal Branding Hub", time: "Yesterday · 4:15 PM", value: 22 },
  { title: "Practice quiz submitted", detail: "Iconic", time: "Monday · 11:05 AM", value: 8 },
];

const certificates = [
  { title: "Communication Essentials", course: "Iconic", date: "Sample · Nov 2026" },
  { title: "Digital Campaign Basics", course: "Digital Skills Hub", date: "Sample · Oct 2026" },
];

function ProgressBar({ value }) {
  return (
    <div
      className="h-2 overflow-hidden rounded-full bg-[#8DB9F0]/15"
      role="progressbar"
      aria-label="Sample course progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
    >
      <div
        className="h-full rounded-full bg-gradient-to-r from-[#FF5A4E] to-[#F5B69E]"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

function UserDashboard() {
  const [activeSection, setActiveSection] = useState("overview");
  const [courseSearch, setCourseSearch] = useState("");
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [settings, setSettings] = useState({ reminders: true, weeklyDigest: false });
  const [settingsNotice, setSettingsNotice] = useState("");

  const courses = enrolledCourses
    .map((enrollment) => ({
      ...enrollment,
      course: coursesData.find((course) => course.id === enrollment.courseId),
    }))
    .filter(({ course }) =>
      course?.title.toLowerCase().includes(courseSearch.trim().toLowerCase())
    );

  const welcome = (
    <section className="relative overflow-hidden rounded-3xl border border-[#8DB9F0]/25 bg-gradient-to-br from-[#202D46] via-[#1A2338] to-[#2D2638] p-5 sm:p-7">
      <div className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full bg-[#FF5A4E]/10 blur-3xl" />
      <div className="relative max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#F5B69E]/30 bg-[#F5B69E]/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.15em] text-[#F5B69E]">
          <Sparkles size={13} /> Sample student profile
        </span>
        <h2 className="mt-4 text-2xl font-black sm:text-3xl">
          Welcome back, Aarav <span className="text-[#FF5A4E]">!</span>
        </h2>
        <p className="mt-2 text-sm leading-6 text-[#E9E8F8]/70">
          A fictional learning snapshot to preview how a student workspace could
          look. No real student account or progress is connected.
        </p>
        <button
          type="button"
          onClick={() => setActiveSection("courses")}
          className="mt-5 rounded-xl bg-[#FF5A4E] px-4 py-2.5 text-sm font-extrabold text-[#141B2D] transition hover:bg-[#F5B69E]"
        >
          Browse your sample courses
        </button>
      </div>
    </section>
  );

  const stats = [
    { label: "Courses in progress", value: "03", icon: BookOpen },
    { label: "Learning hours", value: "24.5", icon: Clock3 },
    { label: "Lessons completed", value: "38", icon: CheckCircle2 },
    { label: "Sample certificates", value: "02", icon: Award },
  ];

  return (
    <DashboardLayout
      badge="Student"
      title="Your learning hub"
      description="Fictional sample data · Nothing here is an authenticated account"
      navigation={navigation}
      activeSection={activeSection}
      onSectionChange={setActiveSection}
    >
      <div className="mb-5 flex flex-wrap items-center gap-2 rounded-xl border border-[#F5B69E]/25 bg-[#F5B69E]/[0.07] px-4 py-3 text-xs leading-5 text-[#F5B69E]">
        <Sparkles size={15} aria-hidden="true" />
        Non-production demo. Sample data is temporary in-memory UI only; no
        session or server changes are made.
      </div>

      {activeSection === "overview" && (
        <div className="space-y-6">
          {welcome}
          <section aria-label="Sample learning statistics" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map(({ label, value, icon: Icon }) => (
              <article key={label} className="rounded-2xl border border-[#8DB9F0]/20 bg-[#1A2338] p-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#8DB9F0]/10 text-[#8DB9F0]">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <p className="mt-4 text-2xl font-black">{value}</p>
                <p className="mt-1 text-xs text-[#E9E8F8]/65">{label} <span className="text-[#F5B69E]">· demo</span></p>
              </article>
            ))}
          </section>

          <div className="grid gap-5 xl:grid-cols-[1.4fr_0.8fr]">
            <section className="rounded-2xl border border-[#8DB9F0]/20 bg-[#1A2338] p-4 sm:p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-black">Continue learning</h2>
                  <p className="mt-1 text-xs text-[#E9E8F8]/60">Sample enrolled courses</p>
                </div>
                <button type="button" onClick={() => setActiveSection("courses")} className="text-xs font-bold text-[#F5B69E] hover:text-[#FF5A4E]">View all</button>
              </div>
              <div className="space-y-3">
                {courses.slice(0, 3).map(({ course, progress, next }) => (
                  <article key={course.id} className="rounded-xl border border-[#8DB9F0]/15 bg-[#141B2D]/50 p-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-extrabold">{course.title}</h3>
                        <p className="mt-1 text-xs text-[#E9E8F8]/60">Next sample lesson: {next}</p>
                      </div>
                      <span className="rounded-full bg-[#8DB9F0]/10 px-2.5 py-1 text-xs font-bold text-[#8DB9F0]">{progress}%</span>
                    </div>
                    <div className="mt-3"><ProgressBar value={progress} /></div>
                    <Link to={`/courses/${course.id}`} className="mt-3 inline-flex text-xs font-bold text-[#F5B69E] hover:underline">View course outline →</Link>
                  </article>
                ))}
              </div>
            </section>

            <div className="space-y-5">
              <section className="rounded-2xl border border-[#8DB9F0]/20 bg-[#1A2338] p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <CalendarDays size={18} className="text-[#FF8A70]" aria-hidden="true" />
                  <h2 className="font-black">Upcoming learning</h2>
                </div>
                <div className="mt-4 rounded-xl border border-[#F5B69E]/20 bg-[#141B2D]/55 p-3.5">
                  <p className="text-[10px] font-black uppercase tracking-wider text-[#F5B69E]">Sample reminder · Friday</p>
                  <h3 className="mt-1 text-sm font-extrabold">Live portfolio Q&amp;A</h3>
                  <p className="mt-1 text-xs text-[#E9E8F8]/60">4:00 PM · 45 minutes · preview only</p>
                </div>
                <div className="mt-3 flex items-start gap-2 text-xs leading-5 text-[#E9E8F8]/65">
                  <Bell size={14} className="mt-0.5 shrink-0 text-[#8DB9F0]" aria-hidden="true" />
                  Reminder schedule is sample content, not a calendar invitation.
                </div>
              </section>
              <section className="rounded-2xl border border-[#8DB9F0]/20 bg-[#1A2338] p-4 sm:p-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h2 className="font-black">Recent activity</h2>
                  <button type="button" onClick={() => setActiveSection("activity")} className="text-xs font-bold text-[#F5B69E] hover:text-[#FF5A4E]">All activity</button>
                </div>
                <ul className="space-y-3">
                  {activityItems.slice(0, 2).map((item) => (
                    <li key={item.title} className="flex gap-3 border-t border-[#8DB9F0]/10 pt-3 first:border-0 first:pt-0">
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#FF5A4E]" />
                      <div><p className="text-xs font-bold">{item.title}</p><p className="mt-1 text-[11px] text-[#E9E8F8]/55">{item.detail} · {item.time}</p></div>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      )}

      {activeSection === "courses" && (
        <section>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div><h2 className="text-2xl font-black">Enrolled courses</h2><p className="mt-1 text-sm text-[#E9E8F8]/65">Sample enrollments and progress indicators</p></div>
            <label className="relative block w-full sm:max-w-xs">
              <span className="sr-only">Search sample courses</span>
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8DB9F0]" />
              <input value={courseSearch} onChange={(event) => setCourseSearch(event.target.value)} placeholder="Search courses" className="w-full rounded-xl py-2.5 pl-9 pr-3 text-sm" />
            </label>
          </div>
          {courses.length ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {courses.map(({ course, progress, next }) => (
                <article key={course.id} className="flex flex-col rounded-2xl border border-[#8DB9F0]/20 bg-[#1A2338] p-5">
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF5A4E]/10 text-[#FF8A70]"><BookOpen size={21} /></span>
                  <p className="text-[10px] font-black uppercase tracking-wider text-[#F5B69E]">Demo enrollment</p>
                  <h3 className="mt-1 text-lg font-black">{course.title}</h3>
                  <p className="mt-1 text-xs text-[#E9E8F8]/60">{course.duration} · {course.modules.length} modules</p>
                  <div className="mt-5 flex justify-between text-xs"><span>Sample progress</span><strong>{progress}%</strong></div>
                  <div className="mt-2"><ProgressBar value={progress} /></div>
                  <p className="mt-4 text-xs leading-5 text-[#E9E8F8]/65">Next lesson: {next}</p>
                  <Link to={`/courses/${course.id}`} className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-[#F5B69E] hover:underline">View course outline <BookOpen size={15} /></Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#8DB9F0]/30 p-8 text-center">
              <Search className="mx-auto text-[#8DB9F0]" />
              <h3 className="mt-3 font-bold">No sample courses match</h3>
              <p className="mt-1 text-sm text-[#E9E8F8]/60">Try another search term or clear the search field.</p>
            </div>
          )}
        </section>
      )}

      {activeSection === "activity" && (
        <section className="rounded-2xl border border-[#8DB9F0]/20 bg-[#1A2338] p-5 sm:p-7">
          <div className="mb-6"><h2 className="text-2xl font-black">Learning activity</h2><p className="mt-1 text-sm text-[#E9E8F8]/65">A sample timeline, not a real account history.</p></div>
          <ol className="space-y-5">
            {activityItems.map((item) => (
              <li key={item.title} className="flex gap-4">
                <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#8DB9F0]/10 text-[#8DB9F0]"><CheckCircle2 size={17} /></span>
                <div className="min-w-0 flex-1 border-b border-[#8DB9F0]/10 pb-4"><div className="flex flex-wrap justify-between gap-2"><h3 className="font-bold">{item.title}</h3><span className="text-xs text-[#E9E8F8]/55">{item.time}</span></div><p className="mt-1 text-sm text-[#E9E8F8]/65">{item.detail} · +{item.value} sample learning points</p></div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {activeSection === "certificates" && (
        <section>
          <div className="mb-5"><h2 className="text-2xl font-black">Certificates</h2><p className="mt-1 text-sm text-[#E9E8F8]/65">Illustrative samples only. These are not official certificates.</p></div>
          <div className="grid gap-4 md:grid-cols-2">
            {certificates.map((certificate) => (
              <article key={certificate.title} className="rounded-2xl border border-[#8DB9F0]/20 bg-[#1A2338] p-5">
                <div className="flex items-center justify-between gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5B69E]/10 text-[#F5B69E]"><Award size={21} /></span><span className="rounded-full border border-[#F5B69E]/25 px-2.5 py-1 text-[10px] font-black uppercase text-[#F5B69E]">Demo · Not official</span></div>
                <h3 className="mt-4 text-lg font-black">{certificate.title}</h3>
                <p className="mt-1 text-sm text-[#E9E8F8]/65">{certificate.course} · {certificate.date}</p>
                <button type="button" onClick={() => setSelectedCertificate(certificate)} className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#8DB9F0]/30 px-4 py-2 text-xs font-bold hover:border-[#F5B69E]"><Download size={15} /> Preview sample</button>
              </article>
            ))}
          </div>
          {selectedCertificate && (
            <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4" role="presentation" onClick={() => setSelectedCertificate(null)}>
              <section role="dialog" aria-modal="true" aria-labelledby="sample-certificate-title" className="w-full max-w-lg rounded-2xl border border-[#F5B69E]/35 bg-[#1A2338] p-6 text-center shadow-2xl" onClick={(event) => event.stopPropagation()}>
                <Award className="mx-auto text-[#F5B69E]" size={32} />
                <p className="mt-3 text-[10px] font-black uppercase tracking-widest text-[#F5B69E]">Sample only · Not an official certificate</p>
                <h3 id="sample-certificate-title" className="mt-2 text-xl font-black">{selectedCertificate.title}</h3>
                <p className="mt-2 text-sm text-[#E9E8F8]/65">This preview is illustrative and cannot be downloaded as a credential.</p>
                <button type="button" onClick={() => setSelectedCertificate(null)} className="mt-5 rounded-xl bg-[#FF5A4E] px-4 py-2 text-sm font-bold text-[#141B2D]">Close preview</button>
              </section>
            </div>
          )}
        </section>
      )}

      {activeSection === "profile" && (
        <section className="max-w-3xl rounded-2xl border border-[#8DB9F0]/20 bg-[#1A2338] p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-4 border-b border-[#8DB9F0]/15 pb-5">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#FF5A4E] to-[#F5B69E] text-xl font-black text-[#141B2D]">AS</span>
            <div><p className="text-[10px] font-black uppercase tracking-wider text-[#F5B69E]">Fictional profile sample</p><h2 className="mt-1 text-2xl font-black">Aarav Sharma</h2><p className="mt-1 text-sm text-[#E9E8F8]/60">Learner · Demo cohort</p></div>
          </div>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            {[["Email", "aarav.sample@example.test"], ["Learning track", "Digital Skills"], ["Member since", "Sample · 2026"], ["Location", "Example city"]].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-[#141B2D]/60 p-4"><dt className="text-xs text-[#E9E8F8]/55">{label}</dt><dd className="mt-1 break-words text-sm font-bold">{value}</dd></div>
            ))}
          </dl>
          <p className="mt-5 text-xs leading-5 text-[#F5B69E]">Profile values are fictional examples. No personal information is loaded, editable, or saved.</p>
        </section>
      )}

      {activeSection === "settings" && (
        <section className="max-w-3xl rounded-2xl border border-[#8DB9F0]/20 bg-[#1A2338] p-5 sm:p-7">
          <div className="mb-5"><h2 className="text-2xl font-black">Account settings preview</h2><p className="mt-1 text-sm text-[#E9E8F8]/65">Toggle examples are temporary UI state; no preferences are stored.</p></div>
          <div className="space-y-3">
            {[["reminders", "Learning reminders", "Sample reminder preference"], ["weeklyDigest", "Weekly learning digest", "Sample email preference"]].map(([key, label, detail]) => (
              <label key={key} className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-[#8DB9F0]/15 bg-[#141B2D]/50 p-4">
                <span><span className="block text-sm font-bold">{label}</span><span className="mt-1 block text-xs text-[#E9E8F8]/55">{detail} · not connected</span></span>
                <input type="checkbox" checked={settings[key]} onChange={(event) => { setSettings((current) => ({ ...current, [key]: event.target.checked })); setSettingsNotice("Preview setting changed for this page only. Nothing was saved."); }} className="h-5 w-5 accent-[#FF5A4E]" />
              </label>
            ))}
          </div>
          <div role="status" aria-live="polite" className="mt-4 min-h-5 text-xs text-[#F5B69E]">{settingsNotice}</div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => { setSettings({ reminders: true, weeklyDigest: false }); setSettingsNotice("Sample settings restored in this page only."); }} className="rounded-xl border border-[#8DB9F0]/30 px-4 py-2 text-xs font-bold hover:border-[#F5B69E]">Reset preview settings</button>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#E9E8F8]/55"><Briefcase size={14} /> Password/security changes require a future backend.</span>
          </div>
        </section>
      )}
    </DashboardLayout>
  );
}

export default UserDashboard;
