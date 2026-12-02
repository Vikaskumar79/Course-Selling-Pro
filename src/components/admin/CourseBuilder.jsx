import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  Clapperboard,
  Eye,
  FileText,
  Pencil,
  Plus,
  Trash2,
  Video,
} from "lucide-react";
import AdminModal from "./AdminModal";

function makeId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function videoEmbedUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    const host = url.hostname.toLowerCase();
    if (host === "youtu.be") {
      const videoId = url.pathname.slice(1);
      return videoId ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}` : "";
    }
    if (host === "youtube.com" || host === "www.youtube.com" || host === "m.youtube.com") {
      const videoId = url.searchParams.get("v");
      return videoId ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}` : "";
    }
    if (host === "vimeo.com" || host === "www.vimeo.com") {
      const videoId = url.pathname.split("/").filter(Boolean)[0];
      return videoId && /^\d+$/.test(videoId) ? `https://player.vimeo.com/video/${videoId}` : "";
    }
    return "";
  } catch {
    return "";
  }
}

function CourseBuilder({ courses, onUpdateCourse, storageBlocked, title = "Course builder" }) {
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id ?? "");
  const [editingModule, setEditingModule] = useState(null);
  const [editingLecture, setEditingLecture] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [previewLecture, setPreviewLecture] = useState(null);
  const [expandedModules, setExpandedModules] = useState({});
  const [notice, setNotice] = useState("");

  const course = useMemo(
    () => courses.find((item) => item.id === selectedCourseId) ?? courses[0],
    [courses, selectedCourseId]
  );
  const modules = course?.modules ?? [];
  const lectureCount = modules.reduce((count, item) => count + item.lectures.length, 0);

  const updateModules = (nextModules, message) => {
    if (!course) return;
    onUpdateCourse(course.id, { modules: nextModules });
    setNotice(`${message} This change is stored only in this browser preview.`);
  };

  const openNewModule = () => setEditingModule({ record: null, index: modules.length });
  const saveModule = (record) => {
    const nextModules = [...modules];
    if (editingModule.record) {
      nextModules[editingModule.index] = { ...nextModules[editingModule.index], ...record };
    } else {
      nextModules.push({ ...record, id: makeId("module"), order: nextModules.length + 1, lectures: [] });
    }
    updateModules(nextModules.map((item, index) => ({ ...item, order: index + 1 })), "Module preview saved.");
    setEditingModule(null);
  };

  const saveLecture = (record) => {
    const { moduleIndex, lecture } = editingLecture;
    const nextModules = [...modules];
    const currentModule = nextModules[moduleIndex];
    const nextLectures = [...currentModule.lectures];
    if (lecture) {
      const lectureIndex = nextLectures.findIndex((item) => item.id === lecture.id);
      nextLectures[lectureIndex] = { ...nextLectures[lectureIndex], ...record };
    } else {
      nextLectures.push({ ...record, id: makeId("lecture"), order: nextLectures.length + 1 });
    }
    nextModules[moduleIndex] = {
      ...currentModule,
      lectures: nextLectures.map((item, index) => ({ ...item, order: index + 1 })),
    };
    updateModules(nextModules, "Lecture preview saved.");
    setEditingLecture(null);
  };

  const confirmDelete = () => {
    if (pendingDelete?.kind === "module") {
      const nextModules = modules
        .filter((item) => item.id !== pendingDelete.record.id)
        .map((item, index) => ({ ...item, order: index + 1 }));
      updateModules(nextModules, "Module removed.");
    } else if (pendingDelete?.kind === "lecture") {
      const nextModules = [...modules];
      const currentModule = nextModules[pendingDelete.moduleIndex];
      nextModules[pendingDelete.moduleIndex] = {
        ...currentModule,
        lectures: currentModule.lectures
        .filter((item) => item.id !== pendingDelete.record.id)
          .map((item, index) => ({ ...item, order: index + 1 })),
      };
      updateModules(nextModules, "Lecture removed.");
    }
    setPendingDelete(null);
  };

  const moveModule = (index, direction) => {
    const destination = index + direction;
    if (destination < 0 || destination >= modules.length) return;
    const nextModules = [...modules];
    [nextModules[index], nextModules[destination]] = [nextModules[destination], nextModules[index]];
    updateModules(nextModules.map((item, itemIndex) => ({ ...item, order: itemIndex + 1 })), "Module order updated.");
  };

  const moveLecture = (moduleIndex, index, direction) => {
    const nextModules = [...modules];
    const nextLectures = [...nextModules[moduleIndex].lectures];
    const destination = index + direction;
    if (destination < 0 || destination >= nextLectures.length) return;
    [nextLectures[index], nextLectures[destination]] = [nextLectures[destination], nextLectures[index]];
    nextModules[moduleIndex].lectures = nextLectures.map((item, itemIndex) => ({ ...item, order: itemIndex + 1 }));
    updateModules(nextModules, "Lecture order updated.");
  };

  if (!course) {
    return (
      <section className="rounded-2xl border border-[#8DB9F0]/20 bg-[#1A2338] p-8 text-center">
        <BookOpen className="mx-auto text-[#8DB9F0]" size={28} />
        <h2 className="mt-3 font-black">No course previews yet</h2>
        <p className="mt-1 text-xs text-[#E9E8F8]/60">Create a sample course before building a curriculum.</p>
      </section>
    );
  }

  return (
    <section className="space-y-5">
      <header className="flex flex-col gap-4 rounded-2xl border border-[#8DB9F0]/20 bg-[#1A2338] p-4 sm:flex-row sm:items-end sm:justify-between sm:p-5">
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#F5B69E]">Curriculum workspace · preview</p>
          <h2 className="mt-1 text-2xl font-black">{title}</h2>
          <p className="mt-1 max-w-2xl text-xs leading-5 text-[#E9E8F8]/65">Organize modules, lectures, learning resources, and preview links. No content is published to the public site.</p>
        </div>
        <label className="block w-full sm:max-w-xs">
          <span className="mb-1.5 block text-[10px] font-bold text-[#E9E8F8]/70">Select course sample</span>
          <select value={course.id} onChange={(event) => { setSelectedCourseId(event.target.value); setNotice(""); }} className="w-full rounded-xl px-3 py-2.5 text-xs">
            {courses.map((item) => <option key={item.id} value={item.id}>{item.title} · demo</option>)}
          </select>
        </label>
      </header>

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          ["Course", course.title],
          ["Modules", modules.length],
          ["Lectures & resources", lectureCount],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-[#8DB9F0]/20 bg-[#1A2338] p-4">
            <p className="text-[10px] font-bold text-[#E9E8F8]/60">{label} · sample</p>
            <p className="mt-2 truncate text-lg font-black">{value}</p>
          </div>
        ))}
      </div>

      {storageBlocked && <p role="status" className="rounded-xl border border-amber-300/25 bg-amber-300/[0.06] px-4 py-3 text-xs text-amber-100">Curriculum editing is paused until saved preview data is reset.</p>}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-black">Curriculum outline</h3>
          <p className="mt-1 text-[10px] text-[#E9E8F8]/55">Module and lecture order is saved in this browser only.</p>
        </div>
        <button type="button" disabled={storageBlocked} onClick={openNewModule} className="inline-flex items-center gap-2 rounded-xl bg-[#FF5A4E] px-4 py-2.5 text-xs font-black text-[#141B2D] hover:bg-[#F5B69E] disabled:opacity-40">
          <Plus size={15} /> Add module
        </button>
      </div>

      {modules.length === 0 && (
        <div className="rounded-2xl border border-dashed border-[#8DB9F0]/25 bg-[#1A2338]/55 px-5 py-12 text-center">
          <BookOpen className="mx-auto text-[#8DB9F0]" size={24} />
          <h3 className="mt-3 text-sm font-bold">This sample course has no modules</h3>
          <p className="mt-1 text-xs text-[#E9E8F8]/60">Add a module to begin its demo curriculum.</p>
        </div>
      )}

      <div className="space-y-3">
        {modules.map((module, moduleIndex) => {
          const expanded = Boolean(expandedModules[module.id]);
          return (
            <article key={module.id} className="overflow-hidden rounded-2xl border border-[#8DB9F0]/20 bg-[#1A2338]">
              <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setExpandedModules((current) => ({ ...current, [module.id]: !current[module.id] }))}
                  className="min-w-0 flex-1 text-left"
                >
                  <span className="flex items-start gap-3">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#8DB9F0]/10 text-[10px] font-black text-[#8DB9F0]">{String(moduleIndex + 1).padStart(2, "0")}</span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-black">{module.title}</span>
                      <span className="mt-1 block text-[10px] text-[#E9E8F8]/55">{module.lectures.length} lecture/resource previews</span>
                    </span>
                  </span>
                </button>
                <div className="flex items-center gap-1">
                  <button type="button" aria-label="Move module up" title="Move up" disabled={storageBlocked || moduleIndex === 0} onClick={() => moveModule(moduleIndex, -1)} className="rounded-lg p-2 text-[#E9E8F8]/65 hover:bg-[#26334D] disabled:opacity-30"><ArrowUp size={14} /></button>
                  <button type="button" aria-label="Move module down" title="Move down" disabled={storageBlocked || moduleIndex === modules.length - 1} onClick={() => moveModule(moduleIndex, 1)} className="rounded-lg p-2 text-[#E9E8F8]/65 hover:bg-[#26334D] disabled:opacity-30"><ArrowDown size={14} /></button>
                  <button type="button" aria-label="Edit module" title="Edit module" disabled={storageBlocked} onClick={() => setEditingModule({ record: module, index: moduleIndex })} className="rounded-lg p-2 text-[#E9E8F8]/65 hover:bg-[#26334D] disabled:opacity-30"><Pencil size={14} /></button>
                  <button type="button" aria-label="Delete module" title="Delete module" disabled={storageBlocked} onClick={() => setPendingDelete({ kind: "module", record: module })} className="rounded-lg p-2 text-[#F5B69E] hover:bg-[#F5B69E]/10 disabled:opacity-30"><Trash2 size={14} /></button>
                  <button type="button" aria-label={expanded ? "Collapse module" : "Expand module"} onClick={() => setExpandedModules((current) => ({ ...current, [module.id]: !current[module.id] }))} className="ml-1 rounded-lg border border-[#8DB9F0]/20 px-3 py-2 text-[10px] font-bold hover:bg-[#26334D]">{expanded ? "Hide" : "Open"}</button>
                </div>
              </div>
              {expanded && (
                <div className="border-t border-[#8DB9F0]/12 bg-[#141B2D]/35 p-4">
                  {module.description && <p className="mb-3 text-xs leading-5 text-[#E9E8F8]/65">{module.description}</p>}
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[10px] font-black uppercase tracking-wider text-[#8DB9F0]">Lessons & resources · demo</p>
                    <button type="button" disabled={storageBlocked} onClick={() => setEditingLecture({ moduleIndex, lecture: null })} className="inline-flex items-center gap-1.5 rounded-lg border border-[#8DB9F0]/25 px-3 py-2 text-[10px] font-bold hover:border-[#F5B69E] disabled:opacity-40"><Plus size={13} /> Add lecture</button>
                  </div>
                  {module.lectures.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-[#8DB9F0]/15 p-5 text-center text-[11px] text-[#E9E8F8]/55">No lesson previews added to this module.</div>
                  ) : (
                    <ol className="space-y-2">
                      {module.lectures.map((lecture, lectureIndex) => (
                        <li key={lecture.id} className="flex flex-col gap-3 rounded-xl border border-[#8DB9F0]/12 bg-[#1A2338]/75 p-3 sm:flex-row sm:items-center">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F5B69E]/10 text-[10px] font-black text-[#F5B69E]">{lectureIndex + 1}</span>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-bold">{lecture.title}</p>
                            <p className="mt-1 text-[10px] text-[#E9E8F8]/55">{lecture.type}{lecture.duration ? ` · ${lecture.duration}` : ""}{lecture.isPreview ? " · preview lesson" : ""}</p>
                          </div>
                          <div className="flex items-center gap-1">
                            <button type="button" aria-label="Preview lecture" title="Preview lesson" onClick={() => setPreviewLecture(lecture)} className="rounded-lg p-2 text-[#8DB9F0] hover:bg-[#8DB9F0]/10"><Eye size={14} /></button>
                            <button type="button" aria-label="Move lecture up" title="Move up" disabled={storageBlocked || lectureIndex === 0} onClick={() => moveLecture(moduleIndex, lectureIndex, -1)} className="rounded-lg p-2 text-[#E9E8F8]/60 hover:bg-[#26334D] disabled:opacity-30"><ArrowUp size={13} /></button>
                            <button type="button" aria-label="Move lecture down" title="Move down" disabled={storageBlocked || lectureIndex === module.lectures.length - 1} onClick={() => moveLecture(moduleIndex, lectureIndex, 1)} className="rounded-lg p-2 text-[#E9E8F8]/60 hover:bg-[#26334D] disabled:opacity-30"><ArrowDown size={13} /></button>
                            <button type="button" aria-label="Edit lecture" title="Edit lesson" disabled={storageBlocked} onClick={() => setEditingLecture({ moduleIndex, lecture })} className="rounded-lg p-2 text-[#E9E8F8]/60 hover:bg-[#26334D] disabled:opacity-30"><Pencil size={13} /></button>
                            <button type="button" aria-label="Delete lecture" title="Delete lesson" disabled={storageBlocked} onClick={() => setPendingDelete({ kind: "lecture", record: lecture, moduleIndex })} className="rounded-lg p-2 text-[#F5B69E] hover:bg-[#F5B69E]/10 disabled:opacity-30"><Trash2 size={13} /></button>
                          </div>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>

      <p className="min-h-5 text-[10px] text-[#F5B69E]" role="status" aria-live="polite">{notice}</p>

      {editingModule && (
        <ModuleFormDialog
          record={editingModule.record}
          onClose={() => setEditingModule(null)}
          onSave={saveModule}
        />
      )}
      {editingLecture && (
        <LectureFormDialog
          record={editingLecture.lecture}
          onClose={() => setEditingLecture(null)}
          onSave={saveLecture}
        />
      )}
      {pendingDelete && (
        <AdminModal
          title={`Delete ${pendingDelete.kind} preview?`}
          description={pendingDelete.kind === "module" ? `Deleting "${pendingDelete.record.title}" also removes its nested lecture previews.` : `Delete "${pendingDelete.record.title}" from this local sample curriculum?`}
          onClose={() => setPendingDelete(null)}
          size="max-w-lg"
        >
          <p className="mb-5 text-xs leading-5 text-[#E9E8F8]/70">This action affects only the demo data stored in this browser. It cannot change a live course.</p>
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button type="button" onClick={() => setPendingDelete(null)} className="rounded-xl border border-[#8DB9F0]/25 px-4 py-2.5 text-xs font-bold hover:bg-[#26334D]">Keep preview</button>
            <button type="button" onClick={confirmDelete} className="rounded-xl bg-[#FF5A4E] px-4 py-2.5 text-xs font-black text-[#141B2D] hover:bg-[#F5B69E]">Delete preview item</button>
          </div>
        </AdminModal>
      )}
      {previewLecture && (
        <LecturePreviewDialog lecture={previewLecture} onClose={() => setPreviewLecture(null)} />
      )}
    </section>
  );
}

function ModuleFormDialog({ record, onClose, onSave }) {
  const [title, setTitle] = useState(record?.title ?? "");
  const [description, setDescription] = useState(record?.description ?? "");
  const [error, setError] = useState("");

  const submit = (event) => {
    event.preventDefault();
    if (!title.trim()) {
      setError("Enter a module title.");
      return;
    }
    onSave({ id: record?.id, title: title.trim(), description: description.trim(), lectures: record?.lectures ?? [] });
  };

  return (
    <AdminModal title={record ? "Edit module preview" : "Add module preview"} description="Module details are local demo content and are not published." onClose={onClose} size="max-w-xl">
      <form onSubmit={submit} className="space-y-4">
        <label className="block text-xs font-bold">Module title <span className="text-[#F5B69E]">*</span><input value={title} onChange={(event) => setTitle(event.target.value)} maxLength={120} required className="mt-2 w-full rounded-xl px-3 py-2.5 text-xs" /></label>
        <label className="block text-xs font-bold">Description<textarea value={description} onChange={(event) => setDescription(event.target.value)} maxLength={600} rows={3} className="mt-2 w-full rounded-xl px-3 py-2.5 text-xs leading-5" /></label>
        {error && <p role="alert" className="text-xs text-[#F5B69E]">{error}</p>}
        <DialogActions onCancel={onClose} submitLabel={record ? "Save module preview" : "Add module preview"} />
      </form>
    </AdminModal>
  );
}

function LectureFormDialog({ record, onClose, onSave }) {
  const [values, setValues] = useState(() => ({
    title: record?.title ?? "",
    type: record?.type ?? "Video",
    description: record?.description ?? "",
    duration: record?.duration ?? "",
    videoUrl: record?.videoUrl ?? "",
    resourceTitle: record?.resourceTitle ?? "",
    resourceUrl: record?.resourceUrl ?? "",
    thumbnailUrl: record?.thumbnailUrl ?? "",
    isPreview: Boolean(record?.isPreview),
  }));
  const [error, setError] = useState("");
  const update = (key, value) => setValues((current) => ({ ...current, [key]: value }));

  const submit = (event) => {
    event.preventDefault();
    if (!values.title.trim()) {
      setError("Enter a lesson title.");
      return;
    }
    if (values.type === "Video" && !values.videoUrl.trim()) {
      setError("Add a video URL for a video lesson.");
      return;
    }
    onSave({ ...values, title: values.title.trim(), description: values.description.trim() });
  };

  return (
    <AdminModal title={record ? "Edit lecture/resource preview" : "Add lecture/resource preview"} description="Add a sample lesson, safe preview URL, and an optional downloadable resource reference." onClose={onClose} size="max-w-2xl">
      <form onSubmit={submit} className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-xs font-bold">Lesson title <span className="text-[#F5B69E]">*</span><input value={values.title} onChange={(event) => update("title", event.target.value)} maxLength={140} required className="mt-2 w-full rounded-xl px-3 py-2.5 text-xs" /></label>
          <label className="text-xs font-bold">Content type<select value={values.type} onChange={(event) => update("type", event.target.value)} className="mt-2 w-full rounded-xl px-3 py-2.5 text-xs"><option>Video</option><option>Reading</option><option>Resource</option><option>Live session</option></select></label>
          <label className="text-xs font-bold">Duration (optional)<input value={values.duration} onChange={(event) => update("duration", event.target.value)} placeholder="e.g. 12 min" maxLength={40} className="mt-2 w-full rounded-xl px-3 py-2.5 text-xs" /></label>
          <label className="flex items-center gap-3 rounded-xl border border-[#8DB9F0]/20 px-3 py-2 text-xs font-bold sm:mt-5"><input type="checkbox" checked={values.isPreview} onChange={(event) => update("isPreview", event.target.checked)} className="h-4 w-4 accent-[#FF5A4E]" />Mark as a sample preview lesson</label>
          <label className="text-xs font-bold sm:col-span-2">Description<textarea value={values.description} onChange={(event) => update("description", event.target.value)} rows={3} maxLength={800} className="mt-2 w-full rounded-xl px-3 py-2.5 text-xs leading-5" /></label>
          <label className="text-xs font-bold sm:col-span-2">Video URL {values.type === "Video" && <span className="text-[#F5B69E]">*</span>}<input type="url" required={values.type === "Video"} value={values.videoUrl} onChange={(event) => update("videoUrl", event.target.value)} placeholder="https://youtu.be/... or a sample video URL" className="mt-2 w-full rounded-xl px-3 py-2.5 text-xs" /><span className="mt-1 block text-[10px] font-normal text-[#E9E8F8]/50">Only YouTube and Vimeo URLs are embedded in the preview; other valid URLs appear as external links.</span></label>
          <label className="text-xs font-bold">Resource title<input value={values.resourceTitle} onChange={(event) => update("resourceTitle", event.target.value)} maxLength={100} placeholder="Optional worksheet/resource" className="mt-2 w-full rounded-xl px-3 py-2.5 text-xs" /></label>
          <label className="text-xs font-bold">Resource URL<input type="url" value={values.resourceUrl} onChange={(event) => update("resourceUrl", event.target.value)} placeholder="https://..." className="mt-2 w-full rounded-xl px-3 py-2.5 text-xs" /></label>
          <label className="text-xs font-bold sm:col-span-2">Thumbnail URL (optional)<input type="url" value={values.thumbnailUrl} onChange={(event) => update("thumbnailUrl", event.target.value)} placeholder="https://..." className="mt-2 w-full rounded-xl px-3 py-2.5 text-xs" /></label>
        </div>
        {error && <p role="alert" className="text-xs font-bold text-[#F5B69E]">{error}</p>}
        <DialogActions onCancel={onClose} submitLabel={record ? "Save lesson preview" : "Add lesson preview"} />
      </form>
    </AdminModal>
  );
}

function DialogActions({ onCancel, submitLabel }) {
  return (
    <div className="flex flex-col-reverse gap-2 border-t border-[#8DB9F0]/15 pt-4 sm:flex-row sm:justify-end">
      <button type="button" onClick={onCancel} className="rounded-xl border border-[#8DB9F0]/25 px-4 py-2.5 text-xs font-bold hover:bg-[#26334D]">Cancel</button>
      <button type="submit" className="rounded-xl bg-[#FF5A4E] px-4 py-2.5 text-xs font-black text-[#141B2D] hover:bg-[#F5B69E]">{submitLabel}</button>
    </div>
  );
}

function LecturePreviewDialog({ lecture, onClose }) {
  const embedUrl = videoEmbedUrl(lecture.videoUrl);
  return (
    <AdminModal title="Lesson preview" description={`${lecture.title} · fictional learning content`} onClose={onClose} size="max-w-3xl">
      <div className="space-y-4">
        {embedUrl ? (
          <div className="aspect-video overflow-hidden rounded-xl border border-[#8DB9F0]/20 bg-black">
            <iframe
              src={embedUrl}
              title={`Preview video: ${lecture.title}`}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              sandbox="allow-scripts allow-same-origin allow-presentation"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
            />
          </div>
        ) : lecture.videoUrl ? (
          <div className="rounded-xl border border-[#8DB9F0]/15 bg-[#141B2D]/60 p-5 text-center">
            <Video className="mx-auto text-[#8DB9F0]" size={24} />
            <p className="mt-2 text-xs font-bold">External video preview</p>
            <p className="mt-1 break-all text-[10px] text-[#E9E8F8]/55">{lecture.videoUrl}</p>
            <a href={lecture.videoUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex rounded-lg border border-[#8DB9F0]/25 px-3 py-2 text-[10px] font-bold text-[#8DB9F0] hover:border-[#F5B69E]">Open sample video link</a>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-[#8DB9F0]/20 bg-[#141B2D]/55 p-7 text-center">
            {lecture.type === "Reading" || lecture.type === "Resource" ? <FileText className="mx-auto text-[#8DB9F0]" size={24} /> : <Clapperboard className="mx-auto text-[#8DB9F0]" size={24} />}
            <p className="mt-2 text-xs font-bold">No playable sample video is attached</p>
            <p className="mt-1 text-[10px] text-[#E9E8F8]/55">This preview remains available even when a lesson is text or resource based.</p>
          </div>
        )}
        {lecture.description && <p className="text-xs leading-5 text-[#E9E8F8]/70">{lecture.description}</p>}
        {lecture.resourceUrl && (
          <a href={lecture.resourceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-[#8DB9F0]/25 px-3 py-2 text-xs font-bold text-[#8DB9F0] hover:border-[#F5B69E]">
            <FileText size={14} /> {lecture.resourceTitle || "Open sample resource"}
          </a>
        )}
        <p className="text-[10px] text-[#F5B69E]">Preview only. External sample media may be unavailable; no file is uploaded or served by this app.</p>
      </div>
    </AdminModal>
  );
}

export default CourseBuilder;
