import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import AdminModal from "./AdminModal";

const pageSize = 8;
const pluralLabels = {
  category: "categories",
  batch: "batches",
  FAQ: "FAQs",
};

function getInitialValues(fields, record) {
  return fields.reduce((values, field) => {
    values[field.key] = record?.[field.key] ?? field.defaultValue ?? (field.type === "checkbox" ? false : "");
    return values;
  }, {});
}

function makePreviewId() {
  return `demo-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function displayField(field, value) {
  if (value === undefined || value === null || value === "") return "—";
  if (field.type === "checkbox") return value ? "Yes" : "No";
  if (field.type === "select") {
    const option = field.options?.find((item) => String(item.value) === String(value));
    return option?.label ?? value;
  }
  return String(value);
}

function StatusBadge({ value }) {
  const positive = ["Published", "Active", "Open", "Scheduled", "Sample"].includes(value);
  const caution = ["Review", "Invited", "Paused", "Draft", "Pending"].includes(value);
  const className = positive
    ? "border-[#8DB9F0]/25 bg-[#8DB9F0]/10 text-[#8DB9F0]"
    : caution
      ? "border-[#F5B69E]/25 bg-[#F5B69E]/10 text-[#F5B69E]"
      : "border-white/10 bg-white/5 text-[#E9E8F8]/70";
  return <span className={`inline-flex whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-bold ${className}`}>{value} · demo</span>;
}

function RecordForm({ fields, record, onSave, onCancel, entityLabel }) {
  const [values, setValues] = useState(() => getInitialValues(fields, record));
  const [validationError, setValidationError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const cleaned = { ...values };
    for (const field of fields) {
      if (field.type === "checkbox") continue;
      if (typeof cleaned[field.key] === "string") cleaned[field.key] = cleaned[field.key].trim();
      if (field.required && !cleaned[field.key]) {
        setValidationError(`${field.label} is required.`);
        return;
      }
      if (field.maxLength && cleaned[field.key]?.length > field.maxLength) {
        setValidationError(`${field.label} must be ${field.maxLength} characters or fewer.`);
        return;
      }
    }

    for (const field of fields) {
      if (field.type === "number" && cleaned[field.key] !== "") {
        const numericValue = Number(cleaned[field.key]);
        if (!Number.isFinite(numericValue)) {
          setValidationError(`${field.label} must be a valid number.`);
          return;
        }
        if (field.min !== undefined && numericValue < field.min) {
          setValidationError(`${field.label} must be at least ${field.min}.`);
          return;
        }
        if (field.max !== undefined && numericValue > field.max) {
          setValidationError(`${field.label} must be no more than ${field.max}.`);
          return;
        }
        cleaned[field.key] = numericValue;
      }
    }

    setValidationError("");
    const saveError = onSave({ ...record, ...cleaned, id: record?.id ?? makePreviewId() });
    if (saveError) setValidationError(saveError);
  };

  const fieldGroups = fields.reduce((groups, field) => {
    const group = field.group ?? "Details";
    if (!groups[group]) groups[group] = [];
    groups[group].push(field);
    return groups;
  }, {});

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <p className="rounded-xl border border-[#F5B69E]/20 bg-[#F5B69E]/[0.06] px-3 py-2 text-[10px] leading-4 text-[#F5B69E]">
        Preview form only. Changes are stored in this browser and are not sent to a server.
      </p>
      {Object.entries(fieldGroups).map(([group, groupFields]) => (
        <fieldset key={group} className="space-y-3">
          {Object.keys(fieldGroups).length > 1 && <legend className="mb-1 text-[10px] font-black uppercase tracking-[0.15em] text-[#8DB9F0]">{group}</legend>}
          <div className="grid gap-3 sm:grid-cols-2">
            {groupFields.map((field) => (
              <div key={field.key} className={`space-y-1.5 ${field.type === "textarea" || field.fullWidth ? "sm:col-span-2" : ""}`}>
                {field.type === "checkbox" ? (
                  <label className="flex min-h-11 items-center gap-3 rounded-xl border border-[#8DB9F0]/20 bg-[#141B2D]/55 px-3 py-2 text-xs font-bold">
                    <input
                      type="checkbox"
                      checked={Boolean(values[field.key])}
                      onChange={(event) => setValues((current) => ({ ...current, [field.key]: event.target.checked }))}
                      className="h-4 w-4 accent-[#FF5A4E]"
                    />
                    {field.label}
                  </label>
                ) : (
                  <>
                    <label htmlFor={`cms-field-${field.key}`} className="block text-[11px] font-bold text-[#E9E8F8]/80">
                      {field.label}{field.required && <span className="ml-1 text-[#F5B69E]" aria-hidden="true">*</span>}
                    </label>
                    {field.type === "textarea" ? (
                      <textarea
                        id={`cms-field-${field.key}`}
                        value={values[field.key] ?? ""}
                        required={field.required}
                        maxLength={field.maxLength}
                        rows={field.rows ?? 3}
                        placeholder={field.placeholder}
                        onChange={(event) => setValues((current) => ({ ...current, [field.key]: event.target.value }))}
                        className="w-full resize-y rounded-xl px-3 py-2.5 text-xs leading-5"
                      />
                    ) : field.type === "select" ? (
                      <select
                        id={`cms-field-${field.key}`}
                        value={values[field.key] ?? ""}
                        required={field.required}
                        onChange={(event) => setValues((current) => ({ ...current, [field.key]: event.target.value }))}
                        className="w-full rounded-xl px-3 py-2.5 text-xs"
                      >
                        {!field.required && <option value="">Not selected</option>}
                        {(field.options ?? []).map((option) => (
                          <option key={option.value} value={option.value}>{option.label}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        id={`cms-field-${field.key}`}
                        type={field.type ?? "text"}
                        value={values[field.key] ?? ""}
                        required={field.required}
                        min={field.min}
                        max={field.max}
                        maxLength={field.maxLength}
                        step={field.step}
                        placeholder={field.placeholder}
                        onChange={(event) => setValues((current) => ({ ...current, [field.key]: event.target.value }))}
                        className="w-full rounded-xl px-3 py-2.5 text-xs"
                      />
                    )}
                    {field.helpText && <p className="text-[10px] leading-4 text-[#E9E8F8]/50">{field.helpText}</p>}
                  </>
                )}
              </div>
            ))}
          </div>
        </fieldset>
      ))}
      {validationError && <p role="alert" className="text-xs font-bold text-[#F5B69E]">{validationError}</p>}
      <div className="flex flex-col-reverse gap-2 border-t border-[#8DB9F0]/15 pt-4 sm:flex-row sm:justify-end">
        <button type="button" onClick={onCancel} className="rounded-xl border border-[#8DB9F0]/25 px-4 py-2.5 text-xs font-bold hover:bg-[#26334D]">Cancel</button>
        <button type="submit" className="rounded-xl bg-[#FF5A4E] px-4 py-2.5 text-xs font-black text-[#141B2D] hover:bg-[#F5B69E]">
          {record ? `Save ${entityLabel} preview` : `Create ${entityLabel} preview`}
        </button>
      </div>
    </form>
  );
}

function AdminCollectionManager({
  title,
  description,
  records,
  fields,
  columns,
  entityLabel = "record",
  onSave,
  onDelete,
  onMove,
  onView,
  onDuplicate,
  filterOptions = [],
  readOnly = false,
  storageBlocked = false,
  defaultSortKey,
  getSearchText,
}) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [activePage, setActivePage] = useState(0);
  const [sortKey, setSortKey] = useState(defaultSortKey ?? columns[0]?.key ?? "id");
  const [sortDirection, setSortDirection] = useState("asc");
  const [editingRecord, setEditingRecord] = useState(null);
  const [creating, setCreating] = useState(false);
  const [viewingRecord, setViewingRecord] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleteError, setDeleteError] = useState("");
  const [notice, setNotice] = useState("");

  const filteredRecords = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return records
      .filter((record) => {
        const searchableText = getSearchText ? getSearchText(record) : JSON.stringify(record);
        const matchesSearch = !normalizedQuery || searchableText.toLowerCase().includes(normalizedQuery);
        const matchesFilter = statusFilter === "All" || String(record.status) === statusFilter;
        return matchesSearch && matchesFilter;
      })
      .sort((left, right) => {
        const leftValue = left[sortKey] ?? "";
        const rightValue = right[sortKey] ?? "";
        const comparison = typeof leftValue === "number" && typeof rightValue === "number"
          ? leftValue - rightValue
          : String(leftValue).localeCompare(String(rightValue), undefined, { numeric: true, sensitivity: "base" });
        return sortDirection === "asc" ? comparison : -comparison;
      });
  }, [getSearchText, records, query, sortDirection, sortKey, statusFilter]);

  const pageCount = Math.max(1, Math.ceil(filteredRecords.length / pageSize));
  const currentPage = Math.min(activePage, pageCount - 1);
  const visibleRecords = filteredRecords.slice(currentPage * pageSize, (currentPage + 1) * pageSize);
  const availableStatuses = filterOptions.length > 0
    ? filterOptions
    : [...new Set(records.map((record) => record.status).filter(Boolean))];

  const saveRecord = (record) => {
    const error = onSave(record);
    if (error) {
      setNotice(error);
      return error;
    }
    setCreating(false);
    setEditingRecord(null);
    setNotice(`${entityLabel} preview updated in this browser only.`);
    return "";
  };

  const confirmDelete = () => {
    const error = onDelete?.(pendingDelete);
    if (error) {
      setDeleteError(error);
      return;
    }
    setPendingDelete(null);
    setDeleteError("");
    setNotice(`${entityLabel} demo record removed from the local preview.`);
  };

  const toggleSort = (key) => {
    if (sortKey === key) setSortDirection((current) => current === "asc" ? "desc" : "asc");
    else {
      setSortKey(key);
      setSortDirection("asc");
    }
    setActivePage(0);
  };

  return (
    <section>
      <div className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#F5B69E]">CMS management · demo data</p>
          <h2 className="mt-1 text-2xl font-black sm:text-3xl">{title}</h2>
          <p className="mt-2 max-w-3xl text-xs leading-5 text-[#E9E8F8]/65">{description}</p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="relative block sm:w-64">
            <span className="sr-only">Search {pluralLabels[entityLabel] ?? `${entityLabel}s`}</span>
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8DB9F0]" />
            <input
              type="search"
              value={query}
              onChange={(event) => { setQuery(event.target.value); setActivePage(0); }}
              placeholder={`Search ${pluralLabels[entityLabel] ?? `${entityLabel}s`}`}
              className="w-full rounded-xl py-2.5 pl-9 pr-3 text-xs"
            />
          </label>
          {availableStatuses.length > 0 && (
            <label>
              <span className="sr-only">Filter {title} by status</span>
              <select value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value); setActivePage(0); }} className="w-full rounded-xl px-3 py-2.5 text-xs sm:w-40">
                <option value="All">All statuses</option>
                {availableStatuses.map((status) => <option key={status} value={status}>{status}</option>)}
              </select>
            </label>
          )}
          {!readOnly && (
            <button
              type="button"
              disabled={storageBlocked}
              onClick={() => { setCreating(true); setNotice(""); }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF5A4E] px-4 py-2.5 text-xs font-black text-[#141B2D] hover:bg-[#F5B69E] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus size={15} /> Add {entityLabel}
            </button>
          )}
        </div>
      </div>

      {storageBlocked && <p role="status" className="mb-4 rounded-xl border border-amber-300/25 bg-amber-300/[0.06] px-4 py-3 text-xs text-amber-100">Editing is paused until saved preview data is reset.</p>}

      <div className="overflow-hidden rounded-2xl border border-[#8DB9F0]/20 bg-[#1A2338]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-xs">
            <thead className="bg-[#202D46] text-[10px] uppercase tracking-wider text-[#E9E8F8]/65">
              <tr>
                {columns.map((column) => (
                  <th key={column.key} scope="col" className="whitespace-nowrap px-4 py-3 font-black">
                    {column.sortable === false ? (
                      column.label
                    ) : (
                      <button type="button" onClick={() => toggleSort(column.key)} className="inline-flex items-center gap-1.5 hover:text-[#F5B69E]">
                        {column.label}
                        {sortKey === column.key && <span aria-label={sortDirection === "asc" ? "sorted ascending" : "sorted descending"}>{sortDirection === "asc" ? "↑" : "↓"}</span>}
                      </button>
                    )}
                  </th>
                ))}
                <th scope="col" className="px-4 py-3 font-black">Actions · preview</th>
              </tr>
            </thead>
            <tbody>
              {visibleRecords.map((record, rowIndex) => (
                <tr key={record.id} className="border-t border-[#8DB9F0]/10 align-middle hover:bg-[#202D46]/35">
                  {columns.map((column, columnIndex) => {
                    const value = column.render ? column.render(record) : record[column.key];
                    return (
                      <td key={`${record.id}-${column.key}`} className={`max-w-[260px] px-4 py-3.5 ${columnIndex === 0 ? "font-bold text-[#F4F1EA]" : "text-[#E9E8F8]/70"}`}>
                        {column.badge ? <StatusBadge value={String(value ?? "Draft")} /> : <span className="block truncate" title={String(value ?? "")}>{value ?? "—"}</span>}
                      </td>
                    );
                  })}
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-1">
                      {onView && (
                        <button type="button" aria-label={`View ${entityLabel} ${record.id}`} title="View sample details" onClick={() => { setViewingRecord(record); onView(record); }} className="rounded-lg p-2 text-[#8DB9F0] hover:bg-[#8DB9F0]/10">
                          <Eye size={14} />
                        </button>
                      )}
                      {onMove && (
                        <>
                          <button type="button" aria-label={`Move ${entityLabel} up`} title="Move up" disabled={rowIndex === 0 && currentPage === 0} onClick={() => onMove(record, -1)} className="rounded-lg p-2 text-[#E9E8F8]/65 hover:bg-[#26334D] disabled:opacity-30"><ArrowUp size={13} /></button>
                          <button type="button" aria-label={`Move ${entityLabel} down`} title="Move down" disabled={rowIndex === visibleRecords.length - 1 && currentPage === pageCount - 1} onClick={() => onMove(record, 1)} className="rounded-lg p-2 text-[#E9E8F8]/65 hover:bg-[#26334D] disabled:opacity-30"><ArrowDown size={13} /></button>
                        </>
                      )}
                      {!readOnly && (
                        <>
                          {onDuplicate && (
                            <button type="button" aria-label={`Duplicate ${entityLabel} ${record.id}`} title="Duplicate as draft preview" disabled={storageBlocked} onClick={() => {
                              const error = onDuplicate({ ...record, id: makePreviewId() });
                              setNotice(error || `${entityLabel} duplicated as a local draft preview.`);
                            }} className="rounded-lg p-2 text-[#E9E8F8]/65 hover:bg-[#26334D] disabled:opacity-30"><Copy size={14} /></button>
                          )}
                          <button type="button" aria-label={`Edit ${entityLabel} ${record.id}`} title="Edit preview" disabled={storageBlocked} onClick={() => { setEditingRecord(record); setNotice(""); }} className="rounded-lg p-2 text-[#E9E8F8]/65 hover:bg-[#26334D] disabled:opacity-30"><Pencil size={14} /></button>
                          {onDelete && (
                            <button type="button" aria-label={`Delete ${entityLabel} ${record.id}`} title="Delete preview" disabled={storageBlocked} onClick={() => { setPendingDelete(record); setDeleteError(""); }} className="rounded-lg p-2 text-[#F5B69E] hover:bg-[#F5B69E]/10 disabled:opacity-30"><Trash2 size={14} /></button>
                          )}
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {visibleRecords.length === 0 && (
          <div className="px-5 py-12 text-center">
            <Search className="mx-auto text-[#8DB9F0]" size={22} />
            <h3 className="mt-3 text-sm font-bold">No matching demo records</h3>
            <p className="mt-1 text-xs text-[#E9E8F8]/60">Try a different search or status filter.</p>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#8DB9F0]/10 px-4 py-3">
          <p className="text-[10px] text-[#E9E8F8]/60">
            {filteredRecords.length === 0
              ? "0 demo records"
              : `${currentPage * pageSize + 1}–${Math.min((currentPage + 1) * pageSize, filteredRecords.length)} of ${filteredRecords.length} demo records`}
          </p>
          <div className="flex items-center gap-2">
            <button type="button" aria-label="Previous page" disabled={currentPage === 0} onClick={() => setActivePage((page) => Math.max(0, page - 1))} className="rounded-lg border border-[#8DB9F0]/20 p-2 disabled:cursor-not-allowed disabled:opacity-35"><ChevronLeft size={15} /></button>
            <span className="min-w-16 text-center text-[10px]">Page {currentPage + 1} of {pageCount}</span>
            <button type="button" aria-label="Next page" disabled={currentPage + 1 >= pageCount} onClick={() => setActivePage((page) => Math.min(pageCount - 1, page + 1))} className="rounded-lg border border-[#8DB9F0]/20 p-2 disabled:cursor-not-allowed disabled:opacity-35"><ChevronRight size={15} /></button>
          </div>
        </div>
      </div>

      <p className="mt-3 min-h-5 text-[10px] text-[#F5B69E]" role="status" aria-live="polite">{notice}</p>

      {(creating || editingRecord) && (
        <AdminModal
          title={`${creating ? "Create" : "Edit"} ${entityLabel} preview`}
          description="Use fictional sample content. This form does not publish to the Skill Up website or update a server."
          onClose={() => { setCreating(false); setEditingRecord(null); }}
        >
          <RecordForm
            key={editingRecord?.id ?? "new"}
            fields={fields}
            record={editingRecord}
            entityLabel={entityLabel}
            onCancel={() => { setCreating(false); setEditingRecord(null); }}
            onSave={saveRecord}
          />
        </AdminModal>
      )}

      {viewingRecord && (
        <AdminModal
          title={`${entityLabel} detail preview`}
          description="Sample record only. No real person or live CMS record is represented."
          onClose={() => setViewingRecord(null)}
        >
          <dl className="grid gap-3 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.key} className={`rounded-xl border border-[#8DB9F0]/15 bg-[#141B2D]/55 p-3 ${field.type === "textarea" ? "sm:col-span-2" : ""}`}>
                <dt className="text-[9px] font-black uppercase tracking-wider text-[#8DB9F0]">{field.label}</dt>
                <dd className="mt-1 whitespace-pre-wrap break-words text-xs leading-5">{displayField(field, viewingRecord[field.key])}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 flex justify-end">
            <button type="button" onClick={() => setViewingRecord(null)} className="rounded-xl border border-[#8DB9F0]/25 px-4 py-2 text-xs font-bold hover:bg-[#26334D]">Close</button>
          </div>
        </AdminModal>
      )}

      {pendingDelete && (
        <AdminModal
          title={`Delete ${entityLabel} preview?`}
          description={`"${pendingDelete[fields[0]?.key] ?? pendingDelete.id}" will be removed only from this browser's demo data.`}
          onClose={() => setPendingDelete(null)}
          size="max-w-lg"
        >
          {deleteError && <p role="alert" className="mb-4 rounded-lg border border-[#F5B69E]/25 bg-[#F5B69E]/[0.06] p-3 text-xs text-[#F5B69E]">{deleteError}</p>}
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button type="button" onClick={() => setPendingDelete(null)} className="rounded-xl border border-[#8DB9F0]/25 px-4 py-2.5 text-xs font-bold hover:bg-[#26334D]">Keep record</button>
            <button type="button" onClick={confirmDelete} className="rounded-xl bg-[#FF5A4E] px-4 py-2.5 text-xs font-black text-[#141B2D] hover:bg-[#F5B69E]">Delete demo record</button>
          </div>
        </AdminModal>
      )}
    </section>
  );
}

export default AdminCollectionManager;
