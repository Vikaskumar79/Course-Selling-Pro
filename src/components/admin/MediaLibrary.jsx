import { useEffect, useRef, useState } from "react";
import { FileText, Search, Upload, Video, X } from "lucide-react";
import AdminModal from "./AdminModal";

const maximumFileSize = 20 * 1024 * 1024;
const allowedTypes = new Set(["image", "video", "application/pdf"]);

function getFileKind(file) {
  if (file.type.startsWith("image/")) return "image";
  if (file.type.startsWith("video/")) return "video";
  if (file.type === "application/pdf") return "application/pdf";
  return "";
}

function formatBytes(bytes) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function MediaLibrary() {
  const [files, setFiles] = useState([]);
  const [query, setQuery] = useState("");
  const [kindFilter, setKindFilter] = useState("all");
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState("");
  const objectUrls = useRef(new Set());

  useEffect(() => () => {
    objectUrls.current.forEach((url) => URL.revokeObjectURL(url));
    objectUrls.current.clear();
  }, []);

  const addFiles = (fileList) => {
    const incoming = Array.from(fileList ?? []);
    const accepted = [];
    const rejected = [];
    incoming.forEach((file) => {
      const kind = getFileKind(file);
      if (!allowedTypes.has(kind)) {
        rejected.push(`${file.name}: select an image, video, or PDF file.`);
        return;
      }
      if (file.size > maximumFileSize) {
        rejected.push(`${file.name}: file exceeds the 20 MB preview limit.`);
        return;
      }
      const url = URL.createObjectURL(file);
      objectUrls.current.add(url);
      accepted.push({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${file.name}`, file, kind, url });
    });

    if (accepted.length) setFiles((current) => [...accepted, ...current]);
    setError(rejected.join(" "));
  };

  const visibleFiles = files.filter((item) => {
    const matchesText = item.file.name.toLowerCase().includes(query.trim().toLowerCase());
    const matchesKind = kindFilter === "all" || item.kind === kindFilter;
    return matchesText && matchesKind;
  });

  const removeFile = (file) => {
    URL.revokeObjectURL(file.url);
    objectUrls.current.delete(file.url);
    setFiles((current) => current.filter((item) => item.id !== file.id));
    setSelectedFile(null);
  };

  return (
    <section className="space-y-5">
      <header className="flex flex-col gap-4 rounded-2xl border border-[#8DB9F0]/20 bg-[#1A2338] p-4 sm:flex-row sm:items-end sm:justify-between sm:p-5">
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#F5B69E]">Asset management · local preview</p>
          <h2 className="mt-1 text-2xl font-black sm:text-3xl">Media library</h2>
          <p className="mt-2 max-w-2xl text-xs leading-5 text-[#E9E8F8]/65">Preview files from your device without uploading them. Selected files are held in memory only and disappear when you leave this page or reload.</p>
        </div>
        <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#FF5A4E] px-4 py-2.5 text-xs font-black text-[#141B2D] hover:bg-[#F5B69E]">
          <Upload size={15} /> Select local files
          <input
            type="file"
            accept="image/*,video/*,application/pdf"
            multiple
            onChange={(event) => {
              addFiles(event.target.files);
              event.target.value = "";
            }}
            className="sr-only"
          />
        </label>
      </header>

      <div className="rounded-xl border border-[#8DB9F0]/15 bg-[#1A2338]/65 px-4 py-3 text-[10px] leading-5 text-[#E9E8F8]/65">
        Allowed previews: images, video, and PDF · 20 MB maximum per file. Nothing is uploaded or written to local storage.
      </div>

      {error && <div role="alert" className="rounded-xl border border-[#F5B69E]/25 bg-[#F5B69E]/[0.06] px-4 py-3 text-xs leading-5 text-[#F5B69E]">{error}</div>}

      <div className="flex flex-col gap-2 sm:flex-row">
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Search selected local files</span>
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8DB9F0]" />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search local file previews" className="w-full rounded-xl py-2.5 pl-9 pr-3 text-xs" />
        </label>
        <label>
          <span className="sr-only">Filter local files by type</span>
          <select value={kindFilter} onChange={(event) => setKindFilter(event.target.value)} className="w-full rounded-xl px-3 py-2.5 text-xs sm:w-44">
            <option value="all">All file types</option>
            <option value="image">Images</option>
            <option value="video">Videos</option>
            <option value="application/pdf">PDF files</option>
          </select>
        </label>
      </div>

      {visibleFiles.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#8DB9F0]/25 bg-[#1A2338]/55 px-5 py-12 text-center">
          <Upload className="mx-auto text-[#8DB9F0]" size={25} />
          <h3 className="mt-3 text-sm font-bold">{files.length ? "No files match this filter" : "No local media selected"}</h3>
          <p className="mt-1 text-xs text-[#E9E8F8]/60">{files.length ? "Change your search or file-type filter." : "Choose a file to preview it in this browser session."}</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {visibleFiles.map((item) => (
            <article key={item.id} className="overflow-hidden rounded-2xl border border-[#8DB9F0]/20 bg-[#1A2338]">
              <button type="button" onClick={() => setSelectedFile(item)} className="group relative block aspect-[16/10] w-full overflow-hidden bg-[#10192B] text-left" aria-label={`Preview ${item.file.name}`}>
                {item.kind === "image" ? (
                  <img src={item.url} alt="" className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]" />
                ) : item.kind === "video" ? (
                  <div className="flex h-full items-center justify-center text-[#8DB9F0]"><Video size={34} /><span className="sr-only">Video preview</span></div>
                ) : (
                  <div className="flex h-full items-center justify-center text-[#F5B69E]"><FileText size={34} /><span className="sr-only">PDF preview</span></div>
                )}
              </button>
              <div className="p-3.5">
                <p className="truncate text-xs font-bold" title={item.file.name}>{item.file.name}</p>
                <p className="mt-1 text-[10px] text-[#E9E8F8]/55">{item.kind === "application/pdf" ? "PDF" : item.kind} · {formatBytes(item.file.size)}</p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <button type="button" onClick={() => setSelectedFile(item)} className="rounded-lg border border-[#8DB9F0]/25 px-3 py-1.5 text-[10px] font-bold text-[#8DB9F0] hover:border-[#F5B69E]">Preview</button>
                  <button type="button" onClick={() => removeFile(item)} className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-[10px] font-bold text-[#F5B69E] hover:bg-[#F5B69E]/10"><X size={12} /> Remove</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {selectedFile && (
        <AdminModal title="Local media preview" description={`${selectedFile.file.name} · held only in this browser session`} onClose={() => setSelectedFile(null)} size="max-w-4xl">
          <div className="overflow-hidden rounded-xl border border-[#8DB9F0]/20 bg-black/30">
            {selectedFile.kind === "image" ? (
              <img src={selectedFile.url} alt={`Local preview of ${selectedFile.file.name}`} className="mx-auto max-h-[65vh] object-contain" />
            ) : selectedFile.kind === "video" ? (
              <video src={selectedFile.url} controls className="max-h-[65vh] w-full" aria-label={`Local video preview ${selectedFile.file.name}`} />
            ) : (
              <iframe src={selectedFile.url} title={`Local PDF preview ${selectedFile.file.name}`} className="h-[65vh] w-full bg-white" />
            )}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[10px] leading-4 text-[#E9E8F8]/55">{formatBytes(selectedFile.file.size)} · No file was uploaded or saved.</p>
            <button type="button" onClick={() => removeFile(selectedFile)} className="rounded-xl border border-[#F5B69E]/25 px-3 py-2 text-[10px] font-bold text-[#F5B69E] hover:bg-[#F5B69E]/10">Remove local preview</button>
          </div>
        </AdminModal>
      )}
    </section>
  );
}

export default MediaLibrary;
