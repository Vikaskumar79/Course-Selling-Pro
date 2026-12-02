import {
  Activity,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  GraduationCap,
  Users,
} from "lucide-react";

const shortcuts = [
  { section: "courses", label: "Manage courses", detail: "Edit sample course catalogue", icon: BookOpen },
  { section: "course-builder", label: "Build curriculum", detail: "Organize sample lessons", icon: GraduationCap },
  { section: "batches", label: "Schedule batches", detail: "Review demo calendars", icon: CalendarDays },
  { section: "students", label: "View students", detail: "Browse fictional profiles", icon: Users },
];

function AdminOverview({ data, onSectionChange }) {
  const publishedCourses = data.courses.filter((item) => item.status === "Published").length;
  const activeStudents = data.students.filter((item) => item.status === "Active").length;
  const averageProgress = data.students.length
    ? Math.round(data.students.reduce((total, item) => total + Number(item.progress || 0), 0) / data.students.length)
    : 0;
  const pipelineStages = ["New", "Screening", "Interview", "Shortlisted"];
  const statCards = [
    { label: "Sample students", value: data.students.length, icon: Users, note: `${activeStudents} active demo profiles` },
    { label: "Course previews", value: data.courses.length, icon: BookOpen, note: `${publishedCourses} marked published · demo only` },
    { label: "Scheduled batches", value: data.batches.filter((item) => item.status === "Scheduled").length, icon: CalendarDays, note: "Illustrative schedules" },
    { label: "Average sample progress", value: `${averageProgress}%`, icon: GraduationCap, note: "Calculated from fictional profiles" },
  ];

  return (
    <section className="space-y-6">
      <header className="rounded-2xl border border-[#8DB9F0]/20 bg-gradient-to-br from-[#202D46] to-[#1A2338] p-5 sm:p-7">
        <p className="text-[9px] font-black uppercase tracking-[0.17em] text-[#F5B69E]">Welcome to the preview workspace</p>
        <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-black sm:text-3xl">CMS dashboard overview</h2>
            <p className="mt-2 max-w-2xl text-xs leading-5 text-[#E9E8F8]/70">A working frontend model for learning operations and website content. All displayed people, records, and metrics are fictional sample data.</p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#F5B69E]/25 bg-[#F5B69E]/[0.07] px-3 py-2 text-[9px] font-black uppercase tracking-wide text-[#F5B69E]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F5B69E]" /> Non-production demo
          </span>
        </div>
      </header>

      <div className="grid gap-3 sm:grid-cols-2 2xl:grid-cols-4">
        {statCards.map(({ label, value, icon: Icon, note }) => (
          <article key={label} className="rounded-2xl border border-[#8DB9F0]/20 bg-[#1A2338] p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[10px] font-bold text-[#E9E8F8]/65">{label}</p>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#8DB9F0]/10 text-[#8DB9F0]"><Icon size={17} /></span>
            </div>
            <p className="mt-4 text-3xl font-black">{value}</p>
            <p className="mt-1 text-[10px] leading-4 text-[#F5B69E]">{note}</p>
          </article>
        ))}
      </div>

      <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,0.8fr)]">
        <section className="min-w-0 rounded-2xl border border-[#8DB9F0]/20 bg-[#1A2338] p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-black">Course catalogue snapshot</h3>
              <p className="mt-1 text-[10px] text-[#E9E8F8]/55">Existing Skill Up course records · demo management copy</p>
            </div>
            <button type="button" onClick={() => onSectionChange("courses")} className="inline-flex items-center gap-1 text-[10px] font-bold text-[#F5B69E] hover:text-[#FF5A4E]">Open courses <ArrowUpRight size={13} /></button>
          </div>
          <div className="space-y-3">
            {data.courses.slice(0, 5).map((course) => {
              const lectureCount = course.modules.reduce((total, module) => total + module.lectures.length, 0);
              return (
                <div key={course.id} className="flex min-w-0 items-center gap-3 rounded-xl border border-[#8DB9F0]/10 bg-[#141B2D]/45 p-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5B69E]/10 text-[#F5B69E]"><BookOpen size={16} /></span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold">{course.title}</p>
                    <p className="mt-1 truncate text-[10px] text-[#E9E8F8]/55">{course.modules.length} modules · {lectureCount} lesson previews</p>
                  </div>
                  <span className={`shrink-0 rounded-full border px-2 py-1 text-[9px] font-bold ${course.status === "Published" ? "border-[#8DB9F0]/20 bg-[#8DB9F0]/[0.07] text-[#8DB9F0]" : "border-[#F5B69E]/20 bg-[#F5B69E]/[0.06] text-[#F5B69E]"}`}>{course.status} · demo</span>
                </div>
              );
            })}
          </div>
        </section>

        <div className="space-y-5">
          <section className="rounded-2xl border border-[#8DB9F0]/20 bg-[#1A2338] p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-black">Application pipeline</h3>
                <p className="mt-1 text-[10px] text-[#E9E8F8]/55">Fictional candidates · demo stages</p>
              </div>
              <button type="button" onClick={() => onSectionChange("placements")} className="text-[10px] font-bold text-[#F5B69E] hover:text-[#FF5A4E]">Manage</button>
            </div>
            <div className="space-y-3">
              {pipelineStages.map((stage) => {
                const count = data.applications.filter((application) => application.status === stage).length;
                const progress = data.applications.length ? Math.round((count / data.applications.length) * 100) : 0;
                return (
                  <div key={stage}>
                    <div className="mb-1.5 flex justify-between text-[10px]"><span>{stage}</span><span className="font-bold text-[#F5B69E]">{count}</span></div>
                    <div className="h-1.5 rounded-full bg-[#8DB9F0]/10"><div className="h-1.5 rounded-full bg-[#8DB9F0]" style={{ width: `${progress}%` }} /></div>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-[9px] text-[#E9E8F8]/50">{data.applications.length} sample application rows · not live recruitment data</p>
          </section>

          <section className="rounded-2xl border border-[#8DB9F0]/20 bg-[#1A2338] p-4 sm:p-5">
          <div className="mb-4">
            <h3 className="text-base font-black">Recent activity</h3>
            <p className="mt-1 text-[10px] text-[#E9E8F8]/55">Sample preview events only</p>
          </div>
          <ol className="space-y-3">
            {data.activity.slice(0, 5).map((item) => (
              <li key={item.id} className="flex gap-3 rounded-xl bg-[#141B2D]/50 p-3">
                <Activity size={15} className="mt-0.5 shrink-0 text-[#F5B69E]" />
                <div className="min-w-0">
                  <p className="text-[11px] font-bold">{item.title}</p>
                  <p className="mt-1 truncate text-[10px] text-[#E9E8F8]/55">{item.detail}</p>
                </div>
              </li>
            ))}
            {data.activity.length === 0 && <li className="rounded-xl border border-dashed border-[#8DB9F0]/20 p-5 text-center text-xs text-[#E9E8F8]/55">No demo activity yet.</li>}
          </ol>
          <p className="mt-4 text-[9px] text-[#E9E8F8]/50">Recent activity can also be opened from the bell menu.</p>
          </section>
        </div>
      </div>

      <section>
        <div className="mb-3">
          <h3 className="text-base font-black">Quick navigation</h3>
          <p className="mt-1 text-[10px] text-[#E9E8F8]/55">Open common management sections.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 2xl:grid-cols-4">
          {shortcuts.map(({ section, label, detail, icon: Icon }) => (
            <button key={section} type="button" onClick={() => onSectionChange(section)} className="group flex items-start gap-3 rounded-2xl border border-[#8DB9F0]/20 bg-[#1A2338] p-4 text-left transition hover:-translate-y-0.5 hover:border-[#F5B69E]/45">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#8DB9F0]/10 text-[#8DB9F0] group-hover:bg-[#F5B69E]/10 group-hover:text-[#F5B69E]"><Icon size={17} /></span>
              <span className="min-w-0"><span className="block text-xs font-black">{label}</span><span className="mt-1 block text-[10px] text-[#E9E8F8]/55">{detail}</span></span>
            </button>
          ))}
        </div>
      </section>
    </section>
  );
}

export default AdminOverview;
