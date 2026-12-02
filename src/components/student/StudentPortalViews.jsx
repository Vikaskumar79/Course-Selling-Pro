import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  Clock3,
  FileText,
  Filter,
  Flame,
  LockKeyhole,
  Play,
  Search,
  Sparkles,
  Trophy,
  Video,
} from "lucide-react";

const sampleAssignments = [
  {
    id: "assignment-funnel-map",
    courseId: "digital-skills-hub",
    title: "Map a customer journey",
    description: "Sketch a fictional customer journey and identify one useful next step at each stage.",
    dueDate: "2026-12-08",
    status: "In progress",
  },
  {
    id: "assignment-content-plan",
    courseId: "digital-skills-hub",
    title: "Draft a one-week content plan",
    description: "Create a small sample content plan with one audience and a clear learning goal.",
    dueDate: "2026-12-15",
    status: "Not started",
  },
  {
    id: "assignment-report-review",
    courseId: "digital-skills-hub",
    title: "Review a sample campaign report",
    description: "Summarize one observation, one limitation, and one experiment to consider.",
    dueDate: "2026-12-20",
    status: "Not started",
  },
];

const weeklyStudyMinutes = [
  { day: "Mon", minutes: 38 },
  { day: "Tue", minutes: 54 },
  { day: "Wed", minutes: 32 },
  { day: "Thu", minutes: 68 },
  { day: "Fri", minutes: 46 },
  { day: "Sat", minutes: 82 },
  { day: "Sun", minutes: 58 },
];

function SectionHeading({ eyebrow, title, description, action }) {
  return (
    <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && (
          <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#D95056]">
            {eyebrow}
          </p>
        )}
        <h2 className="mt-1 text-2xl font-black tracking-tight text-[#14213B] sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#58647B]">
            {description}
          </p>
        )}
      </div>
      {action}
    </header>
  );
}

function ProgressBar({ value, label = "Sample learning progress" }) {
  const safeValue = Math.max(0, Math.min(100, Number(value) || 0));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={safeValue}
      className="h-2 overflow-hidden rounded-full bg-[#E8E7F4]"
    >
      <div
        className="h-full rounded-full bg-gradient-to-r from-[#FF665B] via-[#EF7890] to-[#9C75E8] transition-[width] duration-500"
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
}

function DemoPill({ children, tone = "coral" }) {
  const tones = {
    coral: "bg-[#FFF0ED] text-[#B94248]",
    blue: "bg-[#ECF2FF] text-[#355EA8]",
    lavender: "bg-[#F1EEFF] text-[#6851A5]",
    green: "bg-[#EAF7F1] text-[#28704F]",
    gray: "bg-[#F0F1F5] text-[#5F687B]",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-extrabold ${tones[tone]}`}>
      {children}
    </span>
  );
}

function CourseCover({ course }) {
  if (course.id === "digital-skills-hub") {
    return (
      <div className="relative h-36 overflow-hidden rounded-t-[22px] bg-[#16213B]">
        <img
          src="/skillup-hero-office-background.jpg"
          alt="Sample Skill Up learning room cover"
          className="h-full w-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111A31]/95 via-[#111A31]/50 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-4 text-white">
          <span className="text-[9px] font-black uppercase tracking-[0.18em] text-[#FFB0A1]">
            Skill Up · demo course
          </span>
          <span className="mt-1 max-w-[75%] text-lg font-black leading-tight">
            {course.title}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${course.title} sample course cover`}
      className="relative flex h-36 items-end overflow-hidden rounded-t-[22px] bg-gradient-to-br from-[#182744] via-[#334E7A] to-[#E77782] p-4"
    >
      <div className="absolute -right-7 -top-10 h-36 w-36 rounded-full border-[18px] border-white/10" />
      <div className="absolute right-8 top-6 h-12 w-12 rounded-2xl border border-white/25 bg-white/10 backdrop-blur" />
      <span className="relative max-w-[75%] text-lg font-black leading-tight text-white">
        {course.title}
      </span>
    </div>
  );
}

export function OverviewSection({
  studentName,
  courses,
  overallProgress,
  learningHours,
  upcomingClass,
  recentActivity,
  announcement,
  onNavigate,
}) {
  const enrolledCount = courses.length;
  const completedCount = courses.filter(
    ({ progress, enrollment }) => progress >= 100 || enrollment.status === "Completed"
  ).length;
  const pointString = weeklyStudyMinutes
    .map((item, index) => {
      const x = 25 + index * 52;
      const y = 116 - item.minutes * 0.9;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="space-y-6">
      <section className="relative isolate overflow-hidden rounded-[28px] bg-gradient-to-br from-[#101B35] via-[#1B2B4C] to-[#423553] p-6 text-white shadow-[0_24px_70px_rgba(27,39,68,.22)] sm:p-8 lg:min-h-[250px]">
        <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-[#FF6A66]/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-[-90px] right-[22%] h-52 w-52 rounded-full bg-[#A38BF4]/20 blur-3xl" />
        <div className="relative z-10 max-w-2xl">
          <DemoPill tone="coral">
            <Sparkles size={12} aria-hidden="true" />
            Student portal · local preview
          </DemoPill>
          <h2 className="mt-5 max-w-xl text-3xl font-black leading-tight tracking-tight sm:text-4xl">
            Your next big step starts with one lesson, {studentName.split(" ")[0]}.
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-6 text-white/75">
            A focused place for your sample courses, class schedule, and learning milestones.
            Everything here is fictional demo data.
          </p>
          <button
            type="button"
            onClick={() => onNavigate(courses.length ? "learning-room" : "courses")}
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF665B] to-[#F69A86] px-4 py-2.5 text-sm font-black text-[#241B2A] shadow-lg shadow-[#FF665B]/20 transition hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-white"
          >
            <Play size={16} fill="currentColor" aria-hidden="true" />
            {courses.length ? "Continue learning" : "Explore course previews"}
          </button>
        </div>
        <div className="pointer-events-none absolute bottom-0 right-0 hidden h-full w-[36%] items-end justify-center lg:flex">
          <img
            src="/file_00000000a80881fdbbb6d257c14b026b.png"
            alt=""
            className="max-h-[96%] max-w-full object-contain object-bottom drop-shadow-[0_12px_30px_rgba(0,0,0,.28)]"
          />
        </div>
        <div className="pointer-events-none absolute -bottom-12 right-[31%] hidden h-40 w-40 rounded-full border border-white/10 lg:block" />
      </section>

      <section aria-label="Sample learning statistics" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Enrolled courses", value: enrolledCount, detail: "Linked to CMS demo enrollments", icon: BookOpen, tone: "blue" },
          { label: "Completed courses", value: completedCount, detail: "Based on sample progress", icon: CheckCircle2, tone: "green" },
          { label: "Learning hours", value: `${learningHours} hrs`, detail: "Illustrative sample activity", icon: Clock3, tone: "lavender" },
          { label: "Overall progress", value: `${overallProgress}%`, detail: "From sample lesson checkmarks", icon: Trophy, tone: "coral" },
        ].map(({ label, value, detail, icon: Icon, tone }) => (
          <article key={label} className="rounded-2xl border border-[#E8E8F1] bg-white p-4 shadow-[0_8px_24px_rgba(28,38,64,.04)] sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                tone === "blue" ? "bg-[#ECF2FF] text-[#4772C7]" :
                tone === "green" ? "bg-[#EAF7F1] text-[#398867]" :
                tone === "lavender" ? "bg-[#F1EEFF] text-[#8267C7]" :
                "bg-[#FFF0ED] text-[#D95056]"
              }`}>
                <Icon size={19} aria-hidden="true" />
              </span>
              <DemoPill tone={tone}>Demo</DemoPill>
            </div>
            <p className="mt-4 text-2xl font-black tracking-tight text-[#14213B]">{value}</p>
            <p className="mt-1 text-xs font-bold text-[#3A465F]">{label}</p>
            <p className="mt-1 text-[10px] leading-4 text-[#7C879B]">{detail}</p>
          </article>
        ))}
      </section>

      <div className="grid gap-5 xl:grid-cols-[1.35fr_.85fr]">
        <section className="rounded-2xl border border-[#E8E8F1] bg-white p-5 shadow-[0_8px_24px_rgba(28,38,64,.04)] sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[.15em] text-[#D95056]">Learning rhythm · sample</p>
              <h2 className="mt-1 text-lg font-black text-[#14213B]">Your weekly focus</h2>
            </div>
            <DemoPill tone="lavender">Illustrative minutes</DemoPill>
          </div>
          <div className="mt-5 overflow-hidden rounded-xl bg-gradient-to-b from-[#F5F3FF] to-white p-2">
            <svg
              viewBox="0 0 360 150"
              role="img"
              aria-labelledby="student-chart-title student-chart-description"
              className="h-40 w-full"
            >
              <title id="student-chart-title">Sample weekly learning activity chart</title>
              <desc id="student-chart-description">
                Illustrative learning minutes across seven days. These values are not account analytics.
              </desc>
              {[30, 65, 100].map((y) => (
                <line key={y} x1="20" x2="345" y1={y} y2={y} stroke="#E4E5EF" strokeDasharray="4 5" />
              ))}
              <polyline points={`25,130 ${pointString} 337,130`} fill="none" stroke="transparent" />
              <polygon points={`25,130 ${pointString} 337,130`} fill="url(#studentChartFill)" opacity=".8" />
              <polyline points={pointString} fill="none" stroke="#E45F69" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              {weeklyStudyMinutes.map((item, index) => {
                const x = 25 + index * 52;
                const y = 116 - item.minutes * 0.9;
                return <circle key={item.day} cx={x} cy={y} r="4" fill="#fff" stroke="#E45F69" strokeWidth="3" />;
              })}
              <defs>
                <linearGradient id="studentChartFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#EA7588" stopOpacity=".32" />
                  <stop offset="100%" stopColor="#EA7588" stopOpacity="0" />
                </linearGradient>
              </defs>
              {weeklyStudyMinutes.map((item, index) => (
                <text key={item.day} x={25 + index * 52} y="146" textAnchor="middle" fill="#778198" fontSize="9">
                  {item.day}
                </text>
              ))}
            </svg>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#7C879B]">
            <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#E45F69]" />Minutes practiced · example only</span>
            <span>No tracking or analytics service is connected.</span>
          </div>
        </section>

        <section className="rounded-2xl border border-[#E8E8F1] bg-white p-5 shadow-[0_8px_24px_rgba(28,38,64,.04)] sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[.15em] text-[#D95056]">From your batch</p>
              <h2 className="mt-1 text-lg font-black text-[#14213B]">Upcoming class</h2>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0ED] text-[#D95056]">
              <CalendarDays size={19} aria-hidden="true" />
            </span>
          </div>
          {upcomingClass ? (
            <div className="mt-5 rounded-xl bg-[#F6F5FB] p-4">
              <DemoPill tone="blue">Schedule preview</DemoPill>
              <h3 className="mt-3 text-base font-black text-[#14213B]">{upcomingClass.batch.name}</h3>
              <p className="mt-1 text-xs text-[#667188]">{upcomingClass.course?.title ?? "Course not available"}</p>
              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-lg bg-white p-3">
                  <p className="text-[10px] font-bold text-[#8A93A5]">Next date</p>
                  <p className="mt-1 font-extrabold text-[#26324A]">{upcomingClass.dateLabel}</p>
                </div>
                <div className="rounded-lg bg-white p-3">
                  <p className="text-[10px] font-bold text-[#8A93A5]">Time</p>
                  <p className="mt-1 font-extrabold text-[#26324A]">{upcomingClass.batch.startTime}–{upcomingClass.batch.endTime}</p>
                </div>
              </div>
              <p className="mt-3 rounded-lg border border-[#E7DFFB] bg-white px-3 py-2 text-[10px] leading-4 text-[#6D628F]">
                No meeting room is configured. This is not a live class invitation.
              </p>
            </div>
          ) : (
            <EmptyState
              icon={CalendarDays}
              title="No upcoming sample class"
              description="A class appears here when a batch is linked to this demo learner."
            />
          )}
          <button
            type="button"
            onClick={() => onNavigate("class-schedule")}
            className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#DADCE8] px-3 py-2 text-xs font-extrabold text-[#34415B] transition hover:border-[#D95056] hover:text-[#B94248]"
          >
            Open class schedule <ArrowRight size={14} aria-hidden="true" />
          </button>
        </section>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1fr_1fr]">
        <section className="rounded-2xl border border-[#E8E8F1] bg-white p-5 shadow-[0_8px_24px_rgba(28,38,64,.04)] sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[.15em] text-[#D95056]">Keep your momentum</p>
              <h2 className="mt-1 text-lg font-black text-[#14213B]">Continue learning</h2>
            </div>
            <button type="button" onClick={() => onNavigate("my-courses")} className="text-xs font-extrabold text-[#B94248] hover:underline">
              All courses
            </button>
          </div>
          {courses.length ? (
            <div className="mt-4 space-y-3">
              {courses.slice(0, 3).map((item) => (
                <article key={item.enrollment.id} className="flex flex-col gap-3 rounded-xl border border-[#ECECF3] p-3 sm:flex-row sm:items-center">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#182744] to-[#665D94] text-white">
                    <BookOpen size={19} aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="truncate text-sm font-black text-[#1C2942]">{item.course.title}</h3>
                      <span className="text-xs font-black text-[#B94248]">{item.progress}%</span>
                    </div>
                    <p className="mt-1 text-[10px] text-[#7C879B]">{item.completedCount}/{item.lessons.length} lessons complete · demo</p>
                    <div className="mt-2"><ProgressBar value={item.progress} label={`${item.course.title} progress`} /></div>
                  </div>
                  <button type="button" onClick={() => onNavigate("learning-room", item.course.id)} className="min-h-10 shrink-0 rounded-lg bg-[#182744] px-3 py-2 text-[11px] font-extrabold text-white transition hover:bg-[#2B3D63]">
                    Resume
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState icon={BookOpen} title="No enrolled course previews" description="Course cards appear when the CMS demo has an enrollment for this learner." />
          )}
        </section>

        <section className="rounded-2xl border border-[#E8E8F1] bg-white p-5 shadow-[0_8px_24px_rgba(28,38,64,.04)] sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[.15em] text-[#D95056]">Sample timeline</p>
              <h2 className="mt-1 text-lg font-black text-[#14213B]">Recent learning activity</h2>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1EEFF] text-[#735BB3]">
              <Flame size={18} aria-hidden="true" />
            </span>
          </div>
          {recentActivity.length ? (
            <ol className="mt-4 space-y-4">
              {recentActivity.slice(0, 3).map((activity, index) => (
                <li key={`${activity.lesson.id}-${index}`} className="flex gap-3">
                  <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EAF7F1] text-[#398867]">
                    <Check size={14} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1 border-b border-[#ECECF3] pb-3 last:border-0 last:pb-0">
                    <p className="truncate text-xs font-extrabold text-[#27334C]">{activity.lesson.title}</p>
                    <p className="mt-1 text-[10px] text-[#818BA0]">{activity.course.title} · Sample completion</p>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <EmptyState icon={Clock3} title="No sample activity yet" description="Mark a lesson complete to build a temporary activity timeline." />
          )}
        </section>
      </div>

      <section className="rounded-2xl border border-[#E8E8F1] bg-white p-5 shadow-[0_8px_24px_rgba(28,38,64,.04)] sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[.15em] text-[#D95056]">Preview notice</p>
            <h2 className="mt-1 text-lg font-black text-[#14213B]">Announcements & reminders</h2>
          </div>
          <DemoPill tone="gray">Not delivered</DemoPill>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {announcement ? (
            <article className="rounded-xl border border-[#E9E4F6] bg-[#F8F6FF] p-4">
              <p className="text-[10px] font-black uppercase tracking-wider text-[#735BB3]">CMS announcement · draft preview</p>
              <h3 className="mt-2 text-sm font-black text-[#29354E]">{announcement.title}</h3>
              <p className="mt-1 text-xs leading-5 text-[#69748A]">{announcement.message}</p>
              <p className="mt-2 text-[10px] text-[#8A82A3]">Draft only. This message was not sent to learners.</p>
            </article>
          ) : (
            <article className="rounded-xl border border-dashed border-[#D8D9E5] p-4 text-sm text-[#69748A]">
              No announcement draft is available in the CMS preview.
            </article>
          )}
          <article className="rounded-xl border border-[#F2DFDA] bg-[#FFF7F5] p-4">
            <p className="text-[10px] font-black uppercase tracking-wider text-[#B94248]">Learning reminder · sample</p>
            <h3 className="mt-2 text-sm font-black text-[#29354E]">A short session counts</h3>
            <p className="mt-1 text-xs leading-5 text-[#69748A]">
              Pick one available lesson when it suits you. This reminder is local preview content, not a notification.
            </p>
            <button type="button" onClick={() => onNavigate("learning-room")} className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold text-[#B94248] hover:underline">
              Open learning room <ArrowRight size={13} aria-hidden="true" />
            </button>
          </article>
        </div>
      </section>
    </div>
  );
}

export function CoursesSection({ courses, onContinue, onDetails }) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("progress-desc");

  const visibleCourses = [...courses]
    .filter(({ course, batch, instructor, enrollment }) => {
      const searchText = `${course.title} ${course.shortDesc ?? ""} ${batch?.name ?? ""} ${instructor?.fullName ?? ""}`;
      const matchesSearch = searchText.toLowerCase().includes(query.trim().toLowerCase());
      const matchesStatus = statusFilter === "All" || enrollment.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((left, right) => {
      if (sortOrder === "title-asc") return left.course.title.localeCompare(right.course.title);
      if (sortOrder === "progress-asc") return left.progress - right.progress;
      if (sortOrder === "progress-desc") return right.progress - left.progress;
      return right.course.title.localeCompare(left.course.title);
    });

  return (
    <section>
      <SectionHeading
        eyebrow="Your learning library"
        title="My Courses"
        description="Course details, instructors, batches, and lesson progress are connected to the CMS preview records."
        action={<DemoPill tone="coral">Sample enrollments</DemoPill>}
      />
      <div className="mb-5 grid gap-3 rounded-2xl border border-[#E5E6EE] bg-white p-4 shadow-[0_8px_24px_rgba(28,38,64,.04)] md:grid-cols-[1fr_auto_auto]">
        <label className="relative block min-w-0">
          <span className="sr-only">Search enrolled courses</span>
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7E89A0]" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search course, batch, or instructor"
            className="min-h-11 w-full rounded-xl border border-[#E1E3EC] bg-[#FAFAFD] py-2.5 pl-9 pr-3 text-sm text-[#24314B] placeholder:text-[#8992A4] focus:border-[#D95056] focus:outline-none focus:ring-2 focus:ring-[#D95056]/15"
          />
        </label>
        <label className="flex min-h-11 items-center gap-2 rounded-xl border border-[#E1E3EC] bg-[#FAFAFD] px-3">
          <Filter size={15} className="shrink-0 text-[#7E89A0]" aria-hidden="true" />
          <span className="sr-only">Filter courses by enrollment status</span>
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="min-w-0 bg-transparent text-xs font-bold text-[#34415B] outline-none">
            <option value="All">All statuses</option>
            <option value="Active">Active</option>
            <option value="Paused">Paused</option>
            <option value="Completed">Completed</option>
          </select>
        </label>
        <label className="flex min-h-11 items-center gap-2 rounded-xl border border-[#E1E3EC] bg-[#FAFAFD] px-3">
          <span className="shrink-0 text-[10px] font-bold text-[#7E89A0]">Sort</span>
          <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)} className="min-w-0 bg-transparent text-xs font-bold text-[#34415B] outline-none">
            <option value="progress-desc">Progress: high to low</option>
            <option value="progress-asc">Progress: low to high</option>
            <option value="title-asc">Course: A to Z</option>
            <option value="title-desc">Course: Z to A</option>
          </select>
        </label>
      </div>
      {visibleCourses.length ? (
        <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
          {visibleCourses.map((item) => (
            <article key={item.enrollment.id} className="overflow-hidden rounded-[22px] border border-[#E5E6EE] bg-white shadow-[0_12px_34px_rgba(28,38,64,.06)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(28,38,64,.1)]">
              <CourseCover course={item.course} />
              <div className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <DemoPill tone="blue">{item.course.status ?? "Sample course"} · demo</DemoPill>
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold ${
                    item.enrollment.status === "Active" ? "bg-[#EAF7F1] text-[#28704F]" :
                    item.enrollment.status === "Completed" ? "bg-[#F1EEFF] text-[#6851A5]" :
                    "bg-[#F0F1F5] text-[#5F687B]"
                  }`}>
                    {item.enrollment.status} enrollment
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-black tracking-tight text-[#17243D]">{item.course.title}</h3>
                <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-[#68748B]">
                  {item.course.shortDesc || item.course.about || "Sample course description is not available."}
                </p>
                <div className="mt-4 grid gap-2 rounded-xl bg-[#F7F7FB] p-3 text-[10px] text-[#626E84]">
                  <p><span className="font-extrabold text-[#34415B]">Instructor:</span> {item.instructor?.fullName ?? "Not assigned in this preview"}</p>
                  <p className="truncate"><span className="font-extrabold text-[#34415B]">Batch:</span> {item.batch?.name ?? "No linked batch"}</p>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="font-bold text-[#59657C]">Lesson progress</span>
                  <span className="font-black text-[#B94248]">{item.progress}%</span>
                </div>
                <div className="mt-2"><ProgressBar value={item.progress} label={`${item.course.title} lesson progress`} /></div>
                <p className="mt-2 text-[10px] text-[#828CA0]">{item.completedCount} of {item.lessons.length} lessons complete · demo</p>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => onContinue(item.course.id)} className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FF665B] to-[#F39A88] px-3 py-2 text-[11px] font-black text-[#291C2B] transition hover:brightness-105">
                    <Play size={14} fill="currentColor" aria-hidden="true" /> Continue
                  </button>
                  <button type="button" onClick={() => onDetails(item)} className="min-h-11 rounded-xl border border-[#DADCE8] px-3 py-2 text-[11px] font-extrabold text-[#34415B] transition hover:border-[#D95056] hover:text-[#B94248]">
                    View details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : courses.length ? (
        <EmptyState icon={Search} title="No matching course previews" description="Try another search, or clear the enrollment filter." />
      ) : (
        <EmptyState
          icon={BookOpen}
          title="No courses are linked to this demo learner"
          description="Enrollments come from the Admin CMS preview. This learner has no configured course records yet."
          action={<Link to="/courses" className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-[#182744] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#2B3D63]">Browse public course catalogue <ArrowRight size={14} /></Link>}
        />
      )}
    </section>
  );
}

export function LearningRoomSection({
  courses,
  activeCourseId,
  onCourseChange,
  selectedLessonId,
  onLessonSelect,
  onToggleComplete,
}) {
  const [expandedModules, setExpandedModules] = useState({});
  const [failedVideoId, setFailedVideoId] = useState("");
  const activeCourse = courses.find((item) => item.course.id === activeCourseId) ?? courses[0];
  const courseModules = activeCourse?.course.modules ?? [];
  const lessons = activeCourse?.lessons ?? [];
  const selectedLesson =
    lessons.find((lesson) => lesson.id === selectedLessonId) ??
    lessons.find((lesson) => !activeCourse.completedLessonIds.includes(lesson.id)) ??
    lessons[0];
  const currentIndex = lessons.findIndex((lesson) => lesson.id === selectedLesson?.id);
  const videoSource = selectedLesson ? resolveVideoSource(selectedLesson.videoUrl) : "";

  const selectLesson = (lesson) => {
    if (!activeCourse) return;
    setExpandedModules((current) => ({ ...current, [lesson.moduleId]: true }));
    onLessonSelect(activeCourse.course.id, lesson.id);
  };

  if (!activeCourse) {
    return (
      <section>
        <SectionHeading eyebrow="Focused learning space" title="Learning Room" description="Your selected course, chapters, and lesson previews live here." />
        <EmptyState icon={BookOpen} title="No learning room is configured" description="A course and lesson curriculum need to be linked to the sample learner in the CMS preview." />
      </section>
    );
  }

  if (!lessons.length) {
    return (
      <section>
        <SectionHeading eyebrow="Focused learning space" title="Learning Room" description="Your selected course, chapters, and lesson previews live here." />
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3 rounded-2xl border border-[#E5E6EE] bg-white p-4">
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-[#D95056]">Selected course · demo</p>
            <h3 className="mt-1 text-lg font-black text-[#17243D]">{activeCourse.course.title}</h3>
          </div>
          {courses.length > 1 && <CoursePicker courses={courses} value={activeCourse.course.id} onChange={onCourseChange} />}
        </div>
        <EmptyState icon={Video} title="No lesson previews are available" description="This CMS course has modules but no lecture records. Add lessons in the Admin CMS course builder to see them here." />
      </section>
    );
  }

  return (
    <section>
      <SectionHeading
        eyebrow="Focused learning space · demo"
        title="Learning Room"
        description="Choose a chapter, review its notes, and mark lesson progress for this page session only."
        action={<DemoPill tone="lavender">Local progress preview</DemoPill>}
      />
      <div className="mb-4 flex flex-col gap-3 rounded-2xl border border-[#E5E6EE] bg-white p-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="text-[10px] font-black uppercase tracking-wider text-[#D95056]">Course overview</p>
          <h3 className="mt-1 truncate text-lg font-black text-[#17243D]">{activeCourse.course.title}</h3>
          <p className="mt-1 text-xs text-[#68748B]">{activeCourse.instructor?.fullName ?? "Sample instructor not assigned"} · {activeCourse.batch?.name ?? "No linked batch"}</p>
        </div>
        {courses.length > 1 && <CoursePicker courses={courses} value={activeCourse.course.id} onChange={onCourseChange} />}
      </div>

      <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(260px,.78fr)_minmax(0,1.45fr)]">
        <aside aria-label="Course modules and lessons" className="min-w-0 overflow-hidden rounded-2xl border border-[#E5E6EE] bg-white shadow-[0_8px_24px_rgba(28,38,64,.04)]">
          <div className="border-b border-[#ECECF3] p-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="font-black text-[#17243D]">Course chapters</h3>
                <p className="mt-1 text-[10px] text-[#7C879B]">{lessons.length} lesson previews · sample</p>
              </div>
              <span className="rounded-lg bg-[#F1EEFF] px-2 py-1 text-[10px] font-black text-[#6851A5]">
                {activeCourse.completedCount}/{lessons.length}
              </span>
            </div>
            <div className="mt-3"><ProgressBar value={activeCourse.progress} label="Selected course progress" /></div>
          </div>
          <div className="max-h-[620px] space-y-2 overflow-y-auto p-3">
            {courseModules.map((module, moduleIndex) => {
              const moduleLessons = module.lectures ?? [];
              const expanded = Boolean(expandedModules[module.id]) ||
                moduleLessons.some((lesson) => lesson.id === selectedLesson?.id);
              const moduleCompleted = moduleLessons.filter((lesson) =>
                activeCourse.completedLessonIds.includes(lesson.id)
              ).length;
              return (
                <section key={module.id} className="overflow-hidden rounded-xl border border-[#ECECF3]">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setExpandedModules((current) => ({ ...current, [module.id]: !expanded }))}
                    className="flex min-h-[58px] w-full items-center gap-3 px-3 py-3 text-left transition hover:bg-[#F8F7FC] focus-visible:outline-[#D95056]"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#ECF2FF] text-[10px] font-black text-[#355EA8]">
                      {String(moduleIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-extrabold leading-5 text-[#27334C]">{module.title}</span>
                      <span className="block text-[10px] text-[#8992A4]">{moduleCompleted}/{moduleLessons.length} complete</span>
                    </span>
                    <ChevronDown size={16} className={`shrink-0 text-[#7D879B] transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                  {expanded && (
                    <ol className="space-y-1 border-t border-[#ECECF3] bg-[#FAFAFD] p-2">
                      {moduleLessons.length ? moduleLessons.map((lesson) => {
                        const done = activeCourse.completedLessonIds.includes(lesson.id);
                        const selected = lesson.id === selectedLesson?.id;
                        return (
                          <li key={lesson.id}>
                            <button
                              type="button"
                              aria-current={selected ? "true" : undefined}
                              onClick={() => selectLesson(lesson)}
                              className={`flex min-h-[54px] w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition ${
                                selected ? "bg-[#182744] text-white shadow-sm" : "text-[#3D4961] hover:bg-[#F0EFF7]"
                              }`}
                            >
                              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${done ? "bg-[#D7F0E3] text-[#28704F]" : selected ? "bg-white/15 text-[#FFC2B3]" : "bg-[#ECECF3] text-[#788399]"}`}>
                                {done ? <CheckCircle2 size={14} aria-label="Completed" /> : lesson.type === "Video" ? <Play size={13} aria-label="Video lesson" /> : <FileText size={13} aria-label="Reading lesson" />}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-[11px] font-bold">{lesson.title}</span>
                                <span className={`mt-0.5 block text-[9px] ${selected ? "text-white/60" : "text-[#8A93A5]"}`}>
                                  {lesson.duration || lesson.type} · {done ? "Completed · demo" : "Sample lesson"}
                                </span>
                              </span>
                            </button>
                          </li>
                        );
                      }) : (
                        <li className="px-3 py-4 text-[10px] leading-4 text-[#828CA0]">
                          No lesson previews in this chapter yet.
                        </li>
                      )}
                    </ol>
                  )}
                </section>
              );
            })}
          </div>
        </aside>

        {selectedLesson ? (
          <article className="min-w-0 overflow-hidden rounded-2xl border border-[#E5E6EE] bg-white shadow-[0_8px_24px_rgba(28,38,64,.04)]">
            <div className="border-b border-[#ECECF3] p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <DemoPill tone={selectedLesson.type === "Video" ? "coral" : "blue"}>
                  {selectedLesson.type} lesson · demo
                </DemoPill>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#7D879B]">
                  <Clock3 size={13} aria-hidden="true" /> {selectedLesson.duration || "Duration not available"}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-black leading-tight text-[#17243D] sm:text-2xl">{selectedLesson.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#68748B]">
                {selectedLesson.description || "No lesson description is available in this sample record."}
              </p>
              {selectedLesson.isPreview && <p className="mt-2 text-[10px] font-bold text-[#B94248]">Preview lesson from the Admin CMS sample curriculum.</p>}
            </div>

            {videoSource && failedVideoId !== selectedLesson.id ? (
              <div className="relative aspect-video w-full bg-[#10192B]">
                <video
                  key={selectedLesson.id}
                  src={videoSource}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={`Sample video preview: ${selectedLesson.title}`}
                  onError={() => setFailedVideoId(selectedLesson.id)}
                  className="absolute inset-0 h-full w-full bg-[#10192B] object-contain"
                >
                  Your browser does not support this sample video.
                </video>
              </div>
            ) : (
              <div className="flex aspect-video w-full flex-col items-center justify-center bg-gradient-to-br from-[#121E38] via-[#27365B] to-[#4A405F] px-6 text-center text-white">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#FFB0A1]">
                  {selectedLesson.type === "Video" ? <Video size={25} aria-hidden="true" /> : <FileText size={25} aria-hidden="true" />}
                </span>
                <p className="mt-4 text-sm font-black">
                  {failedVideoId === selectedLesson.id ? "Sample video could not be loaded" : "No sample video attached"}
                </p>
                <p className="mt-2 max-w-md text-xs leading-5 text-white/65">
                  {failedVideoId === selectedLesson.id
                    ? "The configured local preview file is unavailable. No replacement video is being implied."
                    : "This chapter is available as a reading or sample note. The portal does not pretend an unconfigured video exists."}
                </p>
              </div>
            )}

            <div className="space-y-5 p-4 sm:p-6">
              <div className="flex flex-col gap-3 rounded-xl bg-[#F7F7FB] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-wider text-[#7C879B]">Your lesson progress · local only</p>
                  <p className="mt-1 text-sm font-extrabold text-[#27334C]">
                    {activeCourse.completedCount} of {lessons.length} lessons complete · {activeCourse.progress}%
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleComplete(activeCourse.enrollment.id, selectedLesson.id)}
                  className={`inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-black transition ${
                    activeCourse.completedLessonIds.includes(selectedLesson.id)
                      ? "border border-[#CAD0DE] bg-white text-[#3D4961] hover:border-[#D95056]"
                      : "bg-[#182744] text-white hover:bg-[#2B3D63]"
                  }`}
                >
                  {activeCourse.completedLessonIds.includes(selectedLesson.id) ? <CheckCircle2 size={15} /> : <Check size={15} />}
                  {activeCourse.completedLessonIds.includes(selectedLesson.id) ? "Mark incomplete" : "Mark complete"}
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <ResourceNote lesson={selectedLesson} />
                <article className="rounded-xl border border-[#ECECF3] p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F1EEFF] text-[#735BB3]">
                      <BookOpen size={17} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-extrabold text-[#27334C]">Course context</p>
                      <p className="mt-1 text-[10px] leading-4 text-[#7C879B]">{activeCourse.course.title} · {activeCourse.batch?.name ?? "No linked batch"}</p>
                    </div>
                  </div>
                </article>
              </div>

              <div className="flex flex-col-reverse gap-2 border-t border-[#ECECF3] pt-4 sm:flex-row sm:justify-between">
                <button type="button" disabled={currentIndex <= 0} onClick={() => selectLesson(lessons[currentIndex - 1])} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#DADCE8] px-4 py-2 text-xs font-extrabold text-[#34415B] hover:border-[#D95056] disabled:cursor-not-allowed disabled:opacity-40">
                  <ArrowLeft size={14} aria-hidden="true" /> Previous lesson
                </button>
                <button type="button" disabled={currentIndex < 0 || currentIndex >= lessons.length - 1} onClick={() => selectLesson(lessons[currentIndex + 1])} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF665B] to-[#F39A88] px-4 py-2 text-xs font-black text-[#291C2B] hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-45">
                  Next lesson <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        ) : (
          <EmptyState icon={BookOpen} title="No lesson is selected" description="Choose an available lesson from the course chapters." />
        )}
      </div>
      <p className="mt-4 rounded-xl border border-[#E7DFFB] bg-[#F8F6FF] px-4 py-3 text-[10px] leading-5 text-[#6D628F]">
        Demo playback only. Lesson checkmarks live in this page session and are not written to the Admin CMS, local storage, or a server.
      </p>
    </section>
  );
}

function ResourceNote({ lesson }) {
  if (!lesson.notes?.trim()) {
    return (
      <article className="rounded-xl border border-dashed border-[#DADCE8] p-4">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F0F1F5] text-[#778198]">
            <FileText size={17} aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-extrabold text-[#27334C]">Sample notes unavailable</p>
            <p className="mt-1 text-[10px] leading-4 text-[#7C879B]">No downloadable notes are attached to this CMS lesson.</p>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="rounded-xl border border-[#ECECF3] p-4">
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ECF2FF] text-[#4772C7]">
          <FileText size={17} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-extrabold text-[#27334C]">{lesson.resourceTitle || "Sample lesson notes"}</p>
          <p className="mt-1 text-[10px] leading-4 text-[#7C879B]">Generated as a local .txt demo download; not an uploaded course file.</p>
          <button
            type="button"
            onClick={() => downloadText(`${slugify(lesson.title)}-sample-notes.txt`, `${lesson.title}\n\n${lesson.notes}`)}
            className="mt-3 inline-flex min-h-9 items-center gap-2 rounded-lg border border-[#C9D4EB] px-3 py-2 text-[10px] font-extrabold text-[#355EA8] transition hover:border-[#4772C7]"
          >
            <ArrowDownToLine size={14} aria-hidden="true" /> Download sample notes
          </button>
        </div>
      </div>
    </article>
  );
}

function CoursePicker({ courses, value, onChange }) {
  return (
    <label className="block min-w-0 sm:w-64">
      <span className="mb-1.5 block text-[10px] font-bold text-[#69748A]">Select enrolled course</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="min-h-11 w-full rounded-xl border border-[#DADCE8] bg-white px-3 py-2 text-xs font-bold text-[#34415B]">
        {courses.map(({ course }) => <option key={course.id} value={course.id}>{course.title}</option>)}
      </select>
    </label>
  );
}

export function BatchesSection({ batches, onNavigate }) {
  return (
    <section>
      <SectionHeading
        eyebrow="Your cohort"
        title="My Batches"
        description="Batch details are resolved from this learner's CMS enrollment links."
        action={<button type="button" onClick={() => onNavigate("class-schedule")} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#DADCE8] bg-white px-3 py-2 text-xs font-extrabold text-[#34415B] hover:border-[#D95056]"><CalendarDays size={14} /> Open schedule</button>}
      />
      {batches.length ? (
        <div className="grid gap-4 xl:grid-cols-2">
          {batches.map(({ batch, course, instructor, nextClass }) => (
            <article key={batch.id} className="overflow-hidden rounded-2xl border border-[#E5E6EE] bg-white shadow-[0_8px_24px_rgba(28,38,64,.04)]">
              <div className="flex flex-wrap items-start justify-between gap-3 bg-gradient-to-r from-[#121E38] to-[#2D3C62] p-5 text-white">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[.16em] text-[#FFB0A1]">Batch · demo</p>
                  <h3 className="mt-1 text-lg font-black">{batch.name}</h3>
                  <p className="mt-1 break-all text-[10px] text-white/60">Sample batch code · {batch.id}</p>
                </div>
                <DemoPill tone={batch.status === "Scheduled" ? "blue" : "lavender"}>{batch.status}</DemoPill>
              </div>
              <div className="grid gap-3 p-5 sm:grid-cols-2">
                <BatchDetail label="Linked course" value={course?.title ?? "Course not available"} />
                <BatchDetail label="Instructor" value={instructor?.fullName ?? "Not assigned"} />
                <BatchDetail label="Start date" value={formatDate(batch.startDate)} />
                <BatchDetail label="End date" value={formatDate(batch.endDate)} />
                <BatchDetail label="Class days" value={batch.days || "Not configured"} />
                <BatchDetail label="Class time" value={`${batch.startTime || "—"}–${batch.endTime || "—"}`} />
              </div>
              <div className="mx-5 mb-5 rounded-xl border border-[#E7DFFB] bg-[#F8F6FF] p-4">
                <p className="text-[10px] font-black uppercase tracking-wider text-[#735BB3]">Upcoming class · schedule sample</p>
                <p className="mt-1 text-sm font-extrabold text-[#27334C]">{nextClass?.dateLabel ?? "No upcoming date configured"}</p>
                <p className="mt-1 text-[10px] leading-4 text-[#7C879B]">
                  {isMeetingUrl(batch.meetingUrl)
                    ? "A meeting URL is configured for preview only. Opening it does not mean a live class is running."
                    : "No valid meeting URL is configured. This is not a live class invitation."}
                </p>
                {isMeetingUrl(batch.meetingUrl) && (
                  <a href={batch.meetingUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-9 items-center rounded-lg border border-[#D8D0F0] bg-white px-3 py-2 text-[10px] font-extrabold text-[#65529A] hover:border-[#735BB3]">
                    Preview configured meeting URL
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState icon={BookOpen} title="No batches are linked to this learner" description="Batch cards appear only when a CMS enrollment references a batch." />
      )}
    </section>
  );
}

function BatchDetail({ label, value }) {
  return (
    <div className="rounded-xl bg-[#F7F7FB] p-3">
      <p className="text-[9px] font-black uppercase tracking-wider text-[#8791A5]">{label}</p>
      <p className="mt-1 break-words text-xs font-extrabold leading-5 text-[#34415B]">{value}</p>
    </div>
  );
}

export function AssignmentsResourcesSection({ courses, submissions, onToggleSubmission }) {
  const [tab, setTab] = useState("assignments");
  const [query, setQuery] = useState("");
  const enrolledCourseIds = new Set(courses.map((item) => item.course.id));
  const assignments = sampleAssignments
    .filter((assignment) => enrolledCourseIds.has(assignment.courseId))
    .filter((assignment) => {
      const course = courses.find((item) => item.course.id === assignment.courseId)?.course;
      return `${assignment.title} ${course?.title ?? ""}`.toLowerCase().includes(query.trim().toLowerCase());
    });
  const resources = courses.flatMap((item) => {
    const courseFiles = item.course.pdfName
      ? [{
          id: `${item.course.id}-course-pdf`,
          title: item.course.pdfName,
          courseTitle: item.course.title,
          available: false,
          detail: "The CMS sample references a PDF, but no matching file exists in the frontend assets.",
        }]
      : [];
    const lessonFiles = item.lessons.map((lesson) => ({
      id: lesson.id,
      title: lesson.resourceTitle || `${lesson.title} · notes`,
      courseTitle: item.course.title,
      available: Boolean(lesson.notes?.trim()),
      notes: lesson.notes,
      lessonTitle: lesson.title,
      detail: lesson.notes?.trim()
        ? "Sample notes can be generated as a local text download."
        : "No sample file or notes are attached to this lesson.",
    }));
    return [...courseFiles, ...lessonFiles];
  }).filter((resource) => `${resource.title} ${resource.courseTitle}`.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <section>
      <SectionHeading
        eyebrow="Practice and materials"
        title="Assignments & Resources"
        description="Submission controls change only local demo state. Referenced course files are checked and unavailable files are identified."
      />
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Assignments and resources" className="inline-flex rounded-xl border border-[#E1E3EC] bg-white p-1 shadow-sm">
          {[
            ["assignments", "Assignments"],
            ["resources", "Resources"],
          ].map(([value, label]) => (
            <button key={value} type="button" role="tab" aria-selected={tab === value} onClick={() => setTab(value)} className={`min-h-10 rounded-lg px-4 py-2 text-xs font-extrabold transition ${tab === value ? "bg-[#182744] text-white" : "text-[#59657C] hover:bg-[#F3F3F8]"}`}>
              {label}
            </button>
          ))}
        </div>
        <label className="relative block w-full sm:max-w-xs">
          <span className="sr-only">Search assignments and resources</span>
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7E89A0]" aria-hidden="true" />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${tab}`} className="min-h-10 w-full rounded-xl border border-[#E1E3EC] bg-white py-2 pl-9 pr-3 text-xs text-[#24314B]" />
        </label>
      </div>

      {tab === "assignments" ? (
        assignments.length ? (
          <div className="space-y-3">
            {assignments.map((assignment) => {
              const course = courses.find((item) => item.course.id === assignment.courseId)?.course;
              const status = submissions[assignment.id] ?? assignment.status;
              const submitted = status === "Submitted · demo";
              return (
                <article key={assignment.id} className="grid gap-4 rounded-2xl border border-[#E5E6EE] bg-white p-4 shadow-[0_8px_24px_rgba(28,38,64,.04)] sm:grid-cols-[1fr_auto] sm:items-center sm:p-5">
                  <div className="flex gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECF2FF] text-[#4772C7]">
                      <FileText size={18} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-black text-[#27334C]">{assignment.title}</h3>
                        <DemoPill tone={submitted ? "green" : status === "In progress" ? "blue" : "gray"}>{status}</DemoPill>
                      </div>
                      <p className="mt-1 text-xs leading-5 text-[#68748B]">{assignment.description}</p>
                      <p className="mt-2 text-[10px] text-[#828CA0]">{course?.title ?? "Course not available"} · Due {formatDate(assignment.dueDate)} · sample date</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 sm:justify-end">
                    <button type="button" onClick={() => downloadText(`${slugify(assignment.title)}-sample-brief.txt`, `${assignment.title}\n\n${assignment.description}\n\nFictional practice brief · no submission endpoint is connected.`)} className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-[#DADCE8] px-3 py-2 text-[10px] font-extrabold text-[#3D4961] hover:border-[#4772C7]">
                      <ArrowDownToLine size={13} /> Sample brief
                    </button>
                    <button type="button" onClick={() => onToggleSubmission(assignment.id, submitted ? assignment.status : "Submitted · demo")} className={`min-h-10 rounded-lg px-3 py-2 text-[10px] font-extrabold ${submitted ? "border border-[#DADCE8] bg-white text-[#59657C]" : "bg-[#182744] text-white hover:bg-[#2B3D63]"}`}>
                      {submitted ? "Undo preview status" : "Mark demo submitted"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <EmptyState icon={FileText} title="No assignments for this learner" description="Assignment examples are shown only for course IDs linked to the sample learner." />
        )
      ) : resources.length ? (
        <div className="grid gap-3 md:grid-cols-2">
          {resources.map((resource) => (
            <article key={resource.id} className="flex gap-3 rounded-2xl border border-[#E5E6EE] bg-white p-4 shadow-[0_8px_24px_rgba(28,38,64,.04)]">
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${resource.available ? "bg-[#ECF2FF] text-[#4772C7]" : "bg-[#F0F1F5] text-[#778198]"}`}>
                <FileText size={18} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="break-words text-xs font-extrabold text-[#27334C]">{resource.title}</p>
                <p className="mt-1 text-[10px] text-[#7C879B]">{resource.courseTitle}</p>
                <p className="mt-2 text-[10px] leading-4 text-[#7C879B]">{resource.detail}</p>
                {resource.available ? (
                  <button type="button" onClick={() => downloadText(`${slugify(resource.lessonTitle)}-sample-notes.txt`, `${resource.lessonTitle}\n\n${resource.notes}`)} className="mt-3 inline-flex min-h-9 items-center gap-2 rounded-lg border border-[#C9D4EB] px-3 py-2 text-[10px] font-extrabold text-[#355EA8] hover:border-[#4772C7]">
                    <ArrowDownToLine size={13} /> Download sample notes
                  </button>
                ) : (
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-bold text-[#8992A4]"><LockKeyhole size={12} /> Unavailable in this preview</span>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState icon={FileText} title="No resources are linked to this learner" description="Resources follow the CMS courses and lessons attached to this sample enrollment." />
      )}
      <p className="mt-5 rounded-xl border border-[#E7DFFB] bg-[#F8F6FF] px-4 py-3 text-[10px] leading-5 text-[#6D628F]">
        Files are never uploaded or permanently submitted. Sample notes and briefs are generated locally in your browser when you download them.
      </p>
    </section>
  );
}

export function CertificatesSection({ certificates, courses }) {
  const [showDesign, setShowDesign] = useState(false);
  const courseById = new Map(courses.map((item) => [item.course.id, item.course]));
  return (
    <section>
      <SectionHeading
        eyebrow="Recognition · preview"
        title="Certificates"
        description="Only records linked to this demo learner appear. Sample designs are not official credentials."
        action={<DemoPill tone="coral">DEMO · Not official</DemoPill>}
      />
      <div className="grid gap-4 xl:grid-cols-[1fr_.8fr]">
        {certificates.length ? certificates.map((certificate) => (
          <article key={certificate.id} className="rounded-2xl border border-[#E5E6EE] bg-white p-5 shadow-[0_8px_24px_rgba(28,38,64,.04)]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1EEFF] text-[#735BB3]"><Award size={21} /></span>
              <DemoPill tone="lavender">Sample record · not official</DemoPill>
            </div>
            <h3 className="mt-4 text-lg font-black text-[#27334C]">{courseById.get(certificate.courseId)?.title ?? "Sample course certificate"}</h3>
            <p className="mt-1 text-xs text-[#7C879B]">Course completion sample · {certificate.issuedOn || "Date not recorded"}</p>
            <p className="mt-3 text-[10px] leading-5 text-[#7C879B]">This CMS record is illustrative. It is not a downloadable credential and has no verification number.</p>
          </article>
        )) : (
          <EmptyState
            icon={Award}
            title="No certificate records are linked to this learner"
            description="The sample CMS has no issued certificate record for this student. No credential has been created."
          />
        )}
        <article className="rounded-2xl border border-[#E5E6EE] bg-gradient-to-br from-[#171F3B] to-[#4A405F] p-5 text-white shadow-[0_12px_30px_rgba(28,38,64,.12)]">
          <div className="flex items-center justify-between gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#FFB0A1]"><Sparkles size={18} /></span>
            <DemoPill tone="coral">Not issued</DemoPill>
          </div>
          <p className="mt-5 text-[10px] font-black uppercase tracking-[.17em] text-[#FFB0A1]">Design sample only</p>
          <h3 className="mt-2 text-xl font-black">Preview the certificate layout</h3>
          <p className="mt-2 text-xs leading-5 text-white/70">A visual sample without a learner name, signature, credential, or verification code.</p>
          <button type="button" onClick={() => setShowDesign(true)} className="mt-5 min-h-10 rounded-xl border border-white/25 px-4 py-2 text-xs font-extrabold hover:bg-white/10">
            Open design preview
          </button>
        </article>
      </div>
      {showDesign && (
        <StudentDialog title="Certificate design preview" onClose={() => setShowDesign(false)}>
          <div className="rounded-2xl border-[5px] border-[#E5C5A3] bg-[#FFFDF8] p-6 text-center text-[#17243D] sm:p-10">
            <p className="text-[10px] font-black uppercase tracking-[.2em] text-[#B94248]">Skill Up · visual sample</p>
            <div className="mx-auto my-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#F5E9D8] text-[#A36F3F]"><Award size={27} /></div>
            <h3 className="text-2xl font-black">Certificate layout</h3>
            <p className="mt-3 text-sm text-[#68748B]">This is a non-issued design preview.</p>
            <div className="mx-auto mt-6 max-w-xs border-t border-[#D9D3C8] pt-4 text-[10px] leading-5 text-[#8A8376]">
              No student name, course completion, signature, credential number, or verification service is represented.
            </div>
          </div>
        </StudentDialog>
      )}
    </section>
  );
}

export function AchievementsSection({ progress, completedLessonCount, totalLessons }) {
  const milestones = [
    { title: "First lesson", detail: "Complete one lesson preview.", target: 1, current: completedLessonCount, icon: Play },
    { title: "Learning rhythm", detail: "Complete seven lesson previews.", target: 7, current: completedLessonCount, icon: Flame },
    { title: "Halfway marker", detail: "Reach 50% sample course progress.", target: 50, current: progress, icon: Trophy, percent: true },
    { title: "Course finisher", detail: "Complete all available lesson previews.", target: totalLessons, current: completedLessonCount, icon: Award },
  ];
  return (
    <section>
      <SectionHeading eyebrow="Small steps add up" title="Achievements" description="Illustrative milestones are calculated from sample course lessons. They are not official awards." action={<DemoPill tone="lavender">Sample badges</DemoPill>} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {milestones.map(({ title, detail, target, current, icon: Icon, percent }) => {
          const unlocked = current >= target && target > 0;
          const value = Math.min(100, target > 0 ? Math.round((current / target) * 100) : 0);
          return (
            <article key={title} className={`rounded-2xl border p-5 shadow-[0_8px_24px_rgba(28,38,64,.04)] ${unlocked ? "border-[#EAD9E5] bg-white" : "border-[#E5E6EE] bg-[#FAFAFD]"}`}>
              <div className="flex items-start justify-between gap-3">
                <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${unlocked ? "bg-[#FFF0ED] text-[#D95056]" : "bg-[#ECEEF3] text-[#8892A5]"}`}><Icon size={20} /></span>
                {unlocked ? <DemoPill tone="coral">Unlocked · demo</DemoPill> : <LockKeyhole size={16} className="text-[#929BAD]" aria-label="Locked sample milestone" />}
              </div>
              <h3 className="mt-5 text-sm font-black text-[#27334C]">{title}</h3>
              <p className="mt-1 min-h-10 text-[10px] leading-4 text-[#7C879B]">{detail}</p>
              <div className="mt-4"><ProgressBar value={value} label={`${title} sample progress`} /></div>
              <p className="mt-2 text-[10px] font-bold text-[#7C879B]">
                {percent ? `${current}% / ${target}%` : `${Math.min(current, target)} / ${target || "—"} lessons`}
              </p>
            </article>
          );
        })}
      </div>
      <p className="mt-5 rounded-xl border border-[#E7DFFB] bg-[#F8F6FF] px-4 py-3 text-[10px] leading-5 text-[#6D628F]">
        Badges update only with local preview progress. They are not certificates, account history, or verified achievements.
      </p>
    </section>
  );
}

export function NotificationsSection({ notifications, readIds, onToggleRead, onReadAll, onNavigate }) {
  const unreadCount = notifications.filter((item) => !readIds.includes(item.id)).length;
  return (
    <section>
      <SectionHeading
        eyebrow="Your inbox · sample"
        title="Notifications"
        description="Notification actions update only the current page preview. No message is sent or saved."
        action={unreadCount > 0 ? <button type="button" onClick={onReadAll} className="min-h-10 rounded-xl border border-[#DADCE8] bg-white px-3 py-2 text-xs font-extrabold text-[#34415B] hover:border-[#D95056]">Mark all read</button> : <DemoPill tone="green">All caught up</DemoPill>}
      />
      {notifications.length ? (
        <div className="space-y-3">
          {notifications.map((item) => {
            const read = readIds.includes(item.id);
            return (
              <article key={item.id} className={`flex flex-col gap-4 rounded-2xl border p-4 sm:flex-row sm:items-start sm:p-5 ${read ? "border-[#E5E6EE] bg-white" : "border-[#F0D8D5] bg-[#FFFBFA]"}`}>
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.kind === "Announcement draft" ? "bg-[#F1EEFF] text-[#735BB3]" : "bg-[#ECF2FF] text-[#4772C7]"}`}>
                  {item.kind === "Announcement draft" ? <FileText size={18} /> : <CalendarDays size={18} />}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-black text-[#27334C]">{item.title}</h3>
                    <DemoPill tone={item.kind === "Announcement draft" ? "lavender" : "blue"}>{item.kind}</DemoPill>
                    {!read && <span className="h-2 w-2 rounded-full bg-[#D95056]" aria-label="Unread" />}
                  </div>
                  <p className="mt-1 text-xs leading-5 text-[#68748B]">{item.detail}</p>
                  <p className="mt-2 text-[10px] text-[#8992A4]">{item.dateLabel} · sample only</p>
                  {item.destination && (
                    <button type="button" onClick={() => onNavigate(item.destination)} className="mt-3 inline-flex items-center gap-1 text-[10px] font-extrabold text-[#B94248] hover:underline">
                      Open related section <ArrowRight size={12} />
                    </button>
                  )}
                </div>
                <button type="button" onClick={() => onToggleRead(item.id)} className="min-h-9 shrink-0 rounded-lg border border-[#DADCE8] px-3 py-2 text-[10px] font-extrabold text-[#59657C] hover:border-[#D95056] hover:text-[#B94248]">
                  {read ? "Mark unread" : "Mark read"}
                </button>
              </article>
            );
          })}
        </div>
      ) : (
        <EmptyState icon={CheckCircle2} title="No notifications in this preview" description="A class or CMS announcement sample will appear here when one is linked." />
      )}
    </section>
  );
}

export function ProfileSection({
  profile,
  draftProfile = profile,
  setProfile,
  photoUrl,
  onPhotoChange,
  onApply,
  notice,
}) {
  const update = (key, value) => setProfile((current) => ({ ...current, [key]: value }));
  return (
    <section>
      <SectionHeading eyebrow="Personal learning profile" title="My Profile" description="Edit fictional display values for this page session. No account or real personal data is loaded or saved." action={<DemoPill tone="coral">Local preview only</DemoPill>} />
      <div className="grid gap-5 xl:grid-cols-[.8fr_1.2fr]">
        <article className="rounded-2xl border border-[#E5E6EE] bg-gradient-to-br from-[#141F3A] to-[#3E3A5C] p-6 text-white shadow-[0_12px_32px_rgba(28,38,64,.14)]">
          <div className="flex items-center gap-4">
            {photoUrl ? (
              <img src={photoUrl} alt="Local profile image preview" className="h-16 w-16 rounded-full border-2 border-white/40 object-cover" />
            ) : (
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#FF665B] to-[#F2AE9A] text-xl font-black text-[#241B2A]">
                {initials(profile.name)}
              </span>
            )}
            <div>
              <DemoPill tone="coral">Fictional learner</DemoPill>
              <h3 className="mt-2 text-lg font-black">{profile.name || "Sample learner"}</h3>
              <p className="text-xs text-white/65">Student profile preview</p>
            </div>
          </div>
          <div className="mt-6 space-y-3 rounded-xl border border-white/10 bg-white/5 p-4 text-xs">
            <p className="break-all"><span className="font-bold text-white/55">Email</span><br />{profile.email || "Not provided"}</p>
            <p><span className="font-bold text-white/55">Phone</span><br />{profile.phone || "Not provided"}</p>
            <p><span className="font-bold text-white/55">Learning preference</span><br />{profile.learningPreference}</p>
          </div>
          <p className="mt-4 text-[10px] leading-5 text-white/55">Profile image previews are held in memory and cleared when you leave or reload.</p>
        </article>

        <form onSubmit={onApply} className="rounded-2xl border border-[#E5E6EE] bg-white p-5 shadow-[0_8px_24px_rgba(28,38,64,.04)] sm:p-6">
          <h3 className="text-base font-black text-[#27334C]">Profile details</h3>
          <p className="mt-1 text-xs text-[#7C879B]">No password, authentication token, or sensitive account setting is requested.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-extrabold text-[#46536B]">
              Student name
              <input value={draftProfile.name} onChange={(event) => update("name", event.target.value)} required maxLength={80} className="mt-2 min-h-11 w-full rounded-xl border border-[#DADCE8] bg-[#FAFAFD] px-3 py-2 text-sm text-[#24314B]" />
            </label>
            <label className="text-xs font-extrabold text-[#46536B]">
              Email display
              <input type="email" value={draftProfile.email} onChange={(event) => update("email", event.target.value)} required maxLength={120} className="mt-2 min-h-11 w-full rounded-xl border border-[#DADCE8] bg-[#FAFAFD] px-3 py-2 text-sm text-[#24314B]" />
            </label>
            <label className="text-xs font-extrabold text-[#46536B]">
              Phone display
              <input type="tel" value={draftProfile.phone} onChange={(event) => update("phone", event.target.value)} maxLength={24} className="mt-2 min-h-11 w-full rounded-xl border border-[#DADCE8] bg-[#FAFAFD] px-3 py-2 text-sm text-[#24314B]" />
            </label>
            <label className="text-xs font-extrabold text-[#46536B]">
              Learning preference
              <select value={draftProfile.learningPreference} onChange={(event) => update("learningPreference", event.target.value)} className="mt-2 min-h-11 w-full rounded-xl border border-[#DADCE8] bg-[#FAFAFD] px-3 py-2 text-sm text-[#24314B]">
                <option>Short lessons</option>
                <option>Reading first</option>
                <option>Video first</option>
                <option>Weekend study</option>
              </select>
            </label>
            <label className="text-xs font-extrabold text-[#46536B] sm:col-span-2">
              Profile image preview
              <input type="file" accept="image/png,image/jpeg,image/webp" onChange={onPhotoChange} className="mt-2 block min-h-11 w-full rounded-xl border border-[#DADCE8] bg-[#FAFAFD] px-3 py-2 text-xs text-[#24314B] file:mr-3 file:rounded-lg file:border-0 file:bg-[#ECF2FF] file:px-3 file:py-2 file:text-[10px] file:font-bold file:text-[#355EA8]" />
              <span className="mt-1 block text-[10px] font-normal text-[#8992A4]">Images only, up to 5 MB. No upload or permanent save occurs.</span>
            </label>
          </div>
          <button type="submit" className="mt-5 min-h-11 rounded-xl bg-[#182744] px-4 py-2.5 text-xs font-black text-white hover:bg-[#2B3D63]">Apply profile preview</button>
          <p role="status" aria-live="polite" className="mt-3 min-h-5 text-[10px] font-bold text-[#735BB3]">{notice}</p>
        </form>
      </div>
    </section>
  );
}

export function SettingsSection({ preferences, setPreferences, notice, setNotice }) {
  const preferencesList = [
    ["classReminders", "Class reminders", "Sample schedule notices only"],
    ["courseNudges", "Learning nudges", "Local prompts in this preview"],
    ["weeklyDigest", "Weekly learning digest", "No email is sent"],
  ];
  return (
    <section>
      <SectionHeading eyebrow="Make learning yours" title="Settings" description="Preferences update in this page session only. No account changes or notifications are sent." />
      <div className="grid gap-5 xl:grid-cols-[1fr_.8fr]">
        <article className="rounded-2xl border border-[#E5E6EE] bg-white p-5 shadow-[0_8px_24px_rgba(28,38,64,.04)] sm:p-6">
          <h3 className="text-base font-black text-[#27334C]">Learning preferences</h3>
          <div className="mt-4 space-y-3">
            {preferencesList.map(([key, title, detail]) => (
              <label key={key} className="flex min-h-[64px] cursor-pointer items-center justify-between gap-4 rounded-xl border border-[#ECECF3] p-4 transition hover:bg-[#FAFAFD]">
                <span>
                  <span className="block text-xs font-extrabold text-[#34415B]">{title}</span>
                  <span className="mt-1 block text-[10px] text-[#8992A4]">{detail}</span>
                </span>
                <input type="checkbox" checked={preferences[key]} onChange={(event) => {
                  setPreferences((current) => ({ ...current, [key]: event.target.checked }));
                  setNotice("Preference changed for this page session only. Nothing was saved or sent.");
                }} className="h-5 w-5 shrink-0 accent-[#D95056]" />
              </label>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => {
              setPreferences({ classReminders: true, courseNudges: true, weeklyDigest: false });
              setNotice("Sample preferences restored in this page session.");
            }} className="min-h-10 rounded-xl border border-[#DADCE8] px-3 py-2 text-xs font-extrabold text-[#59657C] hover:border-[#D95056]">
              Reset preview preferences
            </button>
            <p role="status" aria-live="polite" className="min-h-5 text-[10px] text-[#735BB3]">{notice}</p>
          </div>
        </article>
        <article className="rounded-2xl border border-[#E5E6EE] bg-gradient-to-br from-[#F7F4FF] to-white p-5 sm:p-6">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1EEFF] text-[#735BB3]"><LockKeyhole size={19} /></span>
          <h3 className="mt-4 text-base font-black text-[#27334C]">Account security</h3>
          <p className="mt-2 text-xs leading-5 text-[#68748B]">
            This frontend preview has no authentication service. Password changes, sign-in security, and account updates are not available here.
          </p>
          <p className="mt-4 rounded-xl border border-[#E7DFFB] bg-white px-4 py-3 text-[10px] leading-5 text-[#6D628F]">
            No password or session is stored in this portal. Demo learning progress and preferences are temporary.
          </p>
        </article>
      </div>
    </section>
  );
}

export function HelpSupportSection({ faqs }) {
  return (
    <section>
      <SectionHeading eyebrow="We're here to help · preview" title="Help & Support" description="These examples use CMS draft content and public-site links. No ticket, chat, or support request is submitted from the portal." />
      <div className="grid gap-5 xl:grid-cols-[1fr_.75fr]">
        <article className="rounded-2xl border border-[#E5E6EE] bg-white p-5 shadow-[0_8px_24px_rgba(28,38,64,.04)] sm:p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECF2FF] text-[#4772C7]"><CircleHelp size={19} /></span>
            <div><h3 className="text-base font-black text-[#27334C]">Frequently asked questions</h3><p className="text-[10px] text-[#8992A4]">CMS draft samples · not published answers</p></div>
          </div>
          {faqs.length ? (
            <div className="mt-4 space-y-2">
              {faqs.map((faq) => (
                <details key={faq.id} className="group rounded-xl border border-[#ECECF3] bg-[#FAFAFD] p-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-xs font-extrabold text-[#34415B] [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <ChevronDown size={15} className="shrink-0 text-[#7C879B] transition group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="mt-3 border-t border-[#ECECF3] pt-3 text-xs leading-5 text-[#68748B]">{faq.answer}</p>
                  <p className="mt-2 text-[9px] font-bold text-[#8A82A3]">{faq.status} · CMS preview only</p>
                </details>
              ))}
            </div>
          ) : (
            <EmptyState icon={CircleHelp} title="No FAQ drafts available" description="Sample answers appear when the CMS preview contains FAQ records." />
          )}
        </article>
        <article className="rounded-2xl border border-[#E5E6EE] bg-gradient-to-br from-[#131F3A] to-[#3D3A5D] p-6 text-white shadow-[0_12px_32px_rgba(28,38,64,.14)]">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#FFB0A1]"><CircleHelp size={19} /></span>
          <p className="mt-5 text-[10px] font-black uppercase tracking-[.16em] text-[#FFB0A1]">Public support page</p>
          <h3 className="mt-2 text-xl font-black">Need more information?</h3>
          <p className="mt-2 text-xs leading-5 text-white/70">Open the existing public Contact page. This student demo does not send support tickets or create a conversation.</p>
          <Link to="/contact" className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF665B] to-[#F39A88] px-4 py-2 text-xs font-black text-[#291C2B] hover:brightness-105">
            Visit public Contact page <ArrowRight size={14} />
          </Link>
        </article>
      </div>
    </section>
  );
}

export function StudentDialog({ title, onClose, children }) {
  return (
    <dialog
      aria-labelledby="student-preview-dialog-title"
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          onClose?.();
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        onClose?.();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      ref={(dialog) => {
        if (dialog && !dialog.open) dialog.showModal();
      }}
      className="m-auto max-h-[90vh] w-[min(94vw,48rem)] overflow-y-auto bg-white p-0 text-[#17243D] backdrop:bg-[#081021]/70"
    >
      <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#ECECF3] bg-white/95 px-5 py-4 backdrop-blur sm:px-6">
        <div className="min-w-0">
          <p className="text-[9px] font-black uppercase tracking-[.16em] text-[#D95056]">DEMO · Local preview</p>
          <h2 id="student-preview-dialog-title" className="mt-1 text-lg font-black text-[#17243D]">{title}</h2>
        </div>
        <form method="dialog">
          <button type="submit" aria-label="Close dialog" className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DADCE8] text-[#59657C] hover:border-[#D95056] hover:text-[#B94248]">
            <span aria-hidden="true">×</span>
          </button>
        </form>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </dialog>
  );
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="rounded-2xl border border-dashed border-[#D8D9E5] bg-white px-5 py-12 text-center shadow-[0_8px_24px_rgba(28,38,64,.03)]">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F1EEFF] text-[#735BB3]">
        <Icon size={22} aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-sm font-black text-[#34415B]">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-[#7C879B]">{description}</p>
      {action}
    </div>
  );
}

function resolveVideoSource(value) {
  if (typeof value !== "string" || !value.trim() || typeof window === "undefined") return "";
  try {
    const url = new URL(value, window.location.origin);
    if (url.origin === window.location.origin && url.pathname.startsWith("/")) return url.href;
    return "";
  } catch {
    return "";
  }
}

function isMeetingUrl(value) {
  if (typeof value !== "string" || !value.trim()) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      ["meet.google.com", "zoom.us", "www.zoom.us", "teams.microsoft.com"].includes(url.hostname.toLowerCase());
  } catch {
    return false;
  }
}

function downloadText(fileName, text) {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function formatDate(value) {
  if (!value) return "Not configured";
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function initials(value) {
  return value.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "").join("");
}
