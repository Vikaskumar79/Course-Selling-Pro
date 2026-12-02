import { useMemo, useState } from "react";
import { CalendarDays, Clock3, ListFilter } from "lucide-react";
import AdminCollectionManager from "./AdminCollectionManager";

function BatchesAndSchedule({ data, onSave, onDelete, storageBlocked, timezone = "Asia/Kolkata" }) {
  const [view, setView] = useState("table");
  const [search, setSearch] = useState("");
  const courseOptions = data.courses.map((course) => ({ value: course.id, label: course.title }));
  const instructorOptions = data.instructors.map((instructor) => ({ value: instructor.id, label: instructor.fullName }));
  const fields = [
    { key: "name", label: "Batch name", required: true, maxLength: 100 },
    { key: "courseId", label: "Course", type: "select", required: true, options: courseOptions },
    { key: "instructorId", label: "Instructor", type: "select", required: true, options: instructorOptions },
    { key: "startDate", label: "Start date", type: "date", required: true },
    { key: "endDate", label: "End date", type: "date", required: true },
    { key: "startTime", label: "Start time", type: "time", required: true },
    { key: "endTime", label: "End time", type: "time", required: true },
    { key: "days", label: "Days", required: true, placeholder: "e.g. Tuesday, Thursday" },
    { key: "capacity", label: "Capacity", type: "number", min: 1, required: true },
    { key: "status", label: "Status", type: "select", required: true, defaultValue: "Draft", options: ["Draft", "Scheduled", "In progress", "Completed", "Cancelled"].map((item) => ({ value: item, label: item })) },
  ];
  const columns = [
    { key: "name", label: "Batch" },
    { key: "courseId", label: "Course", render: (record) => data.courses.find((item) => item.id === record.courseId)?.title ?? "Missing course" },
    { key: "startDate", label: "Starts" },
    { key: "days", label: "Schedule", render: (record) => `${record.days} · ${record.startTime}` },
    { key: "status", label: "Status", badge: true },
  ];

  const visibleSchedule = useMemo(() => data.batches
    .filter((batch) => {
      const courseName = data.courses.find((course) => course.id === batch.courseId)?.title ?? "";
      const instructorName = data.instructors.find((item) => item.id === batch.instructorId)?.fullName ?? "";
      const phrase = `${batch.name} ${batch.days} ${courseName} ${instructorName} ${batch.status}`.toLowerCase();
      return phrase.includes(search.trim().toLowerCase());
    })
    .slice()
    .sort((left, right) => left.startDate.localeCompare(right.startDate)), [data.batches, data.courses, data.instructors, search]);

  const formatDate = (value) => {
    if (!value) return "Date not set";
    const date = new Date(`${value}T00:00:00`);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: timezone });
  };

  return (
    <section className="space-y-5">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#F5B69E]">Learning operations · preview</p>
          <h2 className="mt-1 text-2xl font-black sm:text-3xl">Batches & schedules</h2>
          <p className="mt-2 max-w-2xl text-xs leading-5 text-[#E9E8F8]/65">Manage fictional cohort schedules and their course/instructor references. No meetings are created or invitations sent.</p>
        </div>
        <div className="inline-flex rounded-xl border border-[#8DB9F0]/20 bg-[#1A2338] p-1">
          <button type="button" aria-pressed={view === "table"} onClick={() => setView("table")} className={`rounded-lg px-3 py-2 text-[10px] font-bold ${view === "table" ? "bg-[#FF5A4E] text-[#141B2D]" : "text-[#E9E8F8]/70 hover:bg-[#26334D]"}`}>Table</button>
          <button type="button" aria-pressed={view === "schedule"} onClick={() => setView("schedule")} className={`rounded-lg px-3 py-2 text-[10px] font-bold ${view === "schedule" ? "bg-[#FF5A4E] text-[#141B2D]" : "text-[#E9E8F8]/70 hover:bg-[#26334D]"}`}>Schedule view</button>
        </div>
      </header>

      {view === "table" ? (
        <AdminCollectionManager
          title="Batch schedule records"
          description="Search, filter, sort, add, edit, and remove local batch preview records."
          entityLabel="batch"
          records={data.batches}
          fields={fields}
          columns={columns}
          onSave={onSave}
          onDelete={onDelete}
          storageBlocked={storageBlocked}
        />
      ) : (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-xs font-bold"><CalendarDays size={16} className="text-[#8DB9F0]" /> Schedule preview <span className="text-[10px] font-normal text-[#E9E8F8]/55">· no invites or live events</span></div>
            <label className="relative block sm:w-64">
              <span className="sr-only">Search schedules</span>
              <ListFilter size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8DB9F0]" />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search schedules" className="w-full rounded-xl py-2.5 pl-9 pr-3 text-xs" />
            </label>
          </div>
          {visibleSchedule.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#8DB9F0]/25 bg-[#1A2338]/55 px-5 py-12 text-center text-xs text-[#E9E8F8]/60">No schedules match the search.</div>
          ) : (
            <ol className="space-y-3">
              {visibleSchedule.map((batch) => {
                const course = data.courses.find((item) => item.id === batch.courseId);
                const instructor = data.instructors.find((item) => item.id === batch.instructorId);
                return (
                  <li key={batch.id} className="flex flex-col gap-4 rounded-2xl border border-[#8DB9F0]/20 bg-[#1A2338] p-4 sm:flex-row sm:items-center">
                    <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-[#8DB9F0]/10 text-[#8DB9F0]">
                      <span className="text-[9px] font-black uppercase">{batch.startDate ? new Date(`${batch.startDate}T00:00:00`).toLocaleDateString("en-IN", { month: "short", timeZone: timezone }) : "TBD"}</span>
                      <span className="text-lg font-black leading-5">{batch.startDate ? new Date(`${batch.startDate}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", timeZone: timezone }) : "—"}</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-black">{batch.name}</h3>
                        <span className="rounded-full border border-[#F5B69E]/20 bg-[#F5B69E]/[0.06] px-2 py-0.5 text-[9px] font-bold text-[#F5B69E]">{batch.status} · demo</span>
                      </div>
                      <p className="mt-1 text-[10px] text-[#E9E8F8]/60">{course?.title ?? "Course not selected"} · {instructor?.fullName ?? "Instructor not assigned"}</p>
                      <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-[#E9E8F8]/70">
                        <span className="inline-flex items-center gap-1"><CalendarDays size={12} /> {formatDate(batch.startDate)} – {formatDate(batch.endDate)}</span>
                        <span className="inline-flex items-center gap-1"><Clock3 size={12} /> {batch.days}, {batch.startTime}–{batch.endTime}</span>
                      </p>
                    </div>
                    <span className="text-[10px] text-[#E9E8F8]/55">{data.enrollments.filter((item) => item.batchId === batch.id).length} sample learners · cap {batch.capacity}</span>
                  </li>
                );
              })}
            </ol>
          )}
        </div>
      )}
    </section>
  );
}

export default BatchesAndSchedule;
