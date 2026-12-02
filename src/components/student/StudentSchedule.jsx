import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPin,
} from "lucide-react";
import { EmptyState } from "./StudentPortalViews";
import {
  formatDate,
  getMonthEvents,
  getNextBatchClass,
  parseLocalDate,
  toDateKey,
} from "../../utils/studentSchedule";

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function MeetingDisclosure({ batch }) {
  if (!isValidMeetingUrl(batch.meetingUrl)) {
    return (
      <p className="mt-3 rounded-lg border border-[#E7DFFB] bg-[#F8F6FF] px-3 py-2 text-[10px] leading-4 text-[#6D628F]">
        No valid meeting URL is configured. This is a schedule sample, not a live class.
      </p>
    );
  }
  return (
    <div className="mt-3 rounded-lg border border-[#E7DFFB] bg-[#F8F6FF] px-3 py-2">
      <p className="text-[10px] leading-4 text-[#6D628F]">Configured URL preview only. The demo does not confirm that a class is live.</p>
      <a href={batch.meetingUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-8 items-center rounded-md bg-white px-2.5 py-1 text-[10px] font-extrabold text-[#65529A] ring-1 ring-[#D8D0F0] hover:ring-[#735BB3]">
        Open configured meeting link
      </a>
    </div>
  );
}

function isValidMeetingUrl(value) {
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

export function StudentSchedule({ batches }) {
  const [view, setView] = useState("list");
  const [courseFilter, setCourseFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selectedDate, setSelectedDate] = useState("");

  const availableCourses = useMemo(() => {
    const options = new Map();
    batches.forEach(({ batch, course }) => {
      if (course) options.set(batch.courseId, course.title);
    });
    return [...options.entries()];
  }, [batches]);

  const filteredBatches = batches.filter(({ batch }) =>
    (courseFilter === "All" || batch.courseId === courseFilter) &&
    (statusFilter === "All" || batch.status === statusFilter)
  );
  const upcoming = filteredBatches
    .map((item) => ({ ...item, nextClass: getNextBatchClass(item.batch) }))
    .filter((item) => item.nextClass)
    .sort((left, right) => left.nextClass.date - right.nextClass.date);
  const monthEvents = getMonthEvents(
    filteredBatches,
    visibleMonth.getFullYear(),
    visibleMonth.getMonth()
  );
  const monthStartWeekday = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1).getDay();
  const daysInMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 0).getDate();
  const calendarDays = Array.from({ length: Math.ceil((monthStartWeekday + daysInMonth) / 7) * 7 }, (_, index) => {
    const day = index - monthStartWeekday + 1;
    return day > 0 && day <= daysInMonth
      ? new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), day)
      : null;
  });
  const selectedEvents = selectedDate
    ? monthEvents.filter((event) => event.dateKey === selectedDate)
    : [];
  const statusOptions = [...new Set(batches.map(({ batch }) => batch.status).filter(Boolean))];

  const changeMonth = (amount) => {
    setVisibleMonth((current) => new Date(current.getFullYear(), current.getMonth() + amount, 1));
    setSelectedDate("");
  };

  return (
    <section>
      <header className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[.16em] text-[#D95056]">Batch calendar · preview</p>
          <h2 className="mt-1 text-2xl font-black tracking-tight text-[#14213B] sm:text-3xl">Class Schedule</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#58647B]">
            Recurring dates come from the learner's linked CMS batches. No calendar invitations or live meetings are created.
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <label className="rounded-xl border border-[#E1E3EC] bg-white px-3 py-2">
            <span className="sr-only">Filter class schedule by course</span>
            <select value={courseFilter} onChange={(event) => setCourseFilter(event.target.value)} className="min-h-7 w-full bg-transparent text-xs font-bold text-[#34415B]">
              <option value="All">All enrolled courses</option>
              {availableCourses.map(([id, title]) => <option key={id} value={id}>{title}</option>)}
            </select>
          </label>
          <label className="rounded-xl border border-[#E1E3EC] bg-white px-3 py-2">
            <span className="sr-only">Filter class schedule by batch status</span>
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="min-h-7 w-full bg-transparent text-xs font-bold text-[#34415B]">
              <option value="All">All batch statuses</option>
              {statusOptions.map((status) => <option key={status} value={status}>{status}</option>)}
            </select>
          </label>
          <div className="inline-flex rounded-xl border border-[#E1E3EC] bg-white p-1">
            {["list", "calendar"].map((item) => (
              <button key={item} type="button" aria-pressed={view === item} onClick={() => setView(item)} className={`min-h-9 rounded-lg px-3 py-2 text-[10px] font-extrabold capitalize ${view === item ? "bg-[#182744] text-white" : "text-[#59657C] hover:bg-[#F3F3F8]"}`}>
                {item} view
              </button>
            ))}
          </div>
        </div>
      </header>

      {filteredBatches.length === 0 ? (
        <EmptyState icon={CalendarDays} title="No linked batch schedules" description="A schedule appears when this learner has an enrollment with a matching batch record." />
      ) : view === "list" ? (
        upcoming.length ? (
          <ol className="space-y-3">
            {upcoming.map(({ batch, course, instructor, nextClass }) => (
              <li key={`${batch.id}-${nextClass.dateKey}`} className="rounded-2xl border border-[#E5E6EE] bg-white p-4 shadow-[0_8px_24px_rgba(28,38,64,.04)] sm:p-5">
                <div className="flex flex-col gap-4 md:flex-row md:items-start">
                  <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-gradient-to-br from-[#FFF0ED] to-[#F1EEFF] text-[#B94248]">
                    <span className="text-[9px] font-black uppercase">{nextClass.date.toLocaleDateString("en-IN", { month: "short" })}</span>
                    <span className="text-xl font-black leading-5">{nextClass.date.getDate()}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-black text-[#27334C]">{batch.name}</h3>
                      <span className="rounded-full bg-[#ECF2FF] px-2.5 py-1 text-[9px] font-extrabold text-[#355EA8]">{batch.status} · demo</span>
                    </div>
                    <p className="mt-1 text-xs text-[#68748B]">{course?.title ?? "Course not available"} · {instructor?.fullName ?? "Instructor not assigned"}</p>
                    <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[10px] text-[#59657C]">
                      <span className="inline-flex items-center gap-1.5"><CalendarDays size={13} /> {nextClass.dateLabel}</span>
                      <span className="inline-flex items-center gap-1.5"><Clock3 size={13} /> {batch.startTime}–{batch.endTime}</span>
                      <span className="inline-flex items-center gap-1.5"><MapPin size={13} /> Online · location not configured</span>
                    </p>
                    <MeetingDisclosure batch={batch} />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <EmptyState icon={CalendarDays} title="No upcoming classes in this filter" description="The linked batches have no future scheduled dates." />
        )
      ) : (
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.3fr)_minmax(260px,.7fr)]">
          <section aria-label="Monthly class calendar" className="rounded-2xl border border-[#E5E6EE] bg-white p-4 shadow-[0_8px_24px_rgba(28,38,64,.04)] sm:p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-[#D95056]">Schedule preview</p>
                <h3 className="mt-1 text-lg font-black text-[#27334C]">{visibleMonth.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}</h3>
              </div>
              <div className="flex gap-2">
                <button type="button" aria-label="Previous month" onClick={() => changeMonth(-1)} className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DADCE8] text-[#59657C] hover:border-[#D95056]"><ArrowLeft size={15} /></button>
                <button type="button" aria-label="Next month" onClick={() => changeMonth(1)} className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DADCE8] text-[#59657C] hover:border-[#D95056]"><ArrowRight size={15} /></button>
              </div>
            </div>
            <div className="grid grid-cols-7 border-b border-[#ECECF3] pb-2 text-center text-[9px] font-black uppercase text-[#8992A4]">
              {weekDays.map((day) => <span key={day}>{day}</span>)}
            </div>
            <div className="mt-2 grid grid-cols-7 gap-1.5 sm:gap-2">
              {calendarDays.map((date, index) => {
                if (!date) return <span key={`empty-${index}`} aria-hidden="true" className="min-h-[54px] rounded-lg bg-[#FAFAFD] sm:min-h-[72px]" />;
                const dateKey = toDateKey(date);
                const events = monthEvents.filter((event) => event.dateKey === dateKey);
                const selected = dateKey === selectedDate;
                return (
                  <button
                    key={dateKey}
                    type="button"
                    aria-label={`${formatDate(date)}${events.length ? `, ${events.length} sample class${events.length > 1 ? "es" : ""}` : ""}`}
                    aria-pressed={selected}
                    onClick={() => setSelectedDate(dateKey)}
                    className={`flex min-h-[54px] flex-col items-center justify-start rounded-lg border p-1.5 text-center transition sm:min-h-[72px] sm:p-2 ${
                      selected ? "border-[#D95056] bg-[#FFF0ED] text-[#B94248]" :
                      events.length ? "border-[#DDD8F4] bg-[#F7F5FF] text-[#55457F] hover:border-[#D95056]" :
                      "border-transparent bg-[#FAFAFD] text-[#7C879B] hover:bg-[#F1F1F7]"
                    }`}
                  >
                    <span className={`text-xs font-black ${date.toDateString() === new Date().toDateString() ? "underline decoration-[#D95056] decoration-2 underline-offset-2" : ""}`}>{date.getDate()}</span>
                    {events.length > 0 && <span className="mt-1 max-w-full truncate rounded-full bg-[#735BB3] px-1.5 py-0.5 text-[8px] font-black text-white">{events.length} class{events.length > 1 ? "es" : ""}</span>}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-[10px] text-[#8992A4]">Select a day to inspect linked batch previews. Class indicators are generated from configured batch days.</p>
          </section>
          <aside className="rounded-2xl border border-[#E5E6EE] bg-white p-4 shadow-[0_8px_24px_rgba(28,38,64,.04)] sm:p-5">
            <h3 className="text-base font-black text-[#27334C]">{selectedDate ? formatDate(parseLocalDate(selectedDate)) : "Choose a calendar day"}</h3>
            {selectedEvents.length ? (
              <ol className="mt-4 space-y-3">
                {selectedEvents.map(({ batch, course, instructor, dateKey }) => (
                  <li key={`${batch.id}-${dateKey}`} className="rounded-xl border border-[#ECECF3] bg-[#FAFAFD] p-3.5">
                    <p className="text-[10px] font-black uppercase tracking-wider text-[#735BB3]">{batch.startTime}–{batch.endTime} · demo</p>
                    <h4 className="mt-1 text-xs font-black text-[#27334C]">{batch.name}</h4>
                    <p className="mt-1 text-[10px] leading-4 text-[#7C879B]">{course?.title ?? "Course not available"} · {instructor?.fullName ?? "Instructor not assigned"}</p>
                    <MeetingDisclosure batch={batch} />
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-3 rounded-xl bg-[#F7F7FB] p-4 text-xs leading-5 text-[#7C879B]">No sample class is scheduled for this date.</p>
            )}
          </aside>
        </div>
      )}
    </section>
  );
}
