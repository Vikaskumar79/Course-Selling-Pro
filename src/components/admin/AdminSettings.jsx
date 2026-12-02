import { useState } from "react";
import { Database, RotateCcw, Save, ShieldAlert } from "lucide-react";
import AdminModal from "./AdminModal";

function AdminSettings({ settings, onSave, onReset, storageBlocked, storageError }) {
  const [values, setValues] = useState(settings);
  const [activeTab, setActiveTab] = useState("general");
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [notice, setNotice] = useState("");

  const update = (key, value) => setValues((current) => ({ ...current, [key]: value }));

  const saveSettings = (event) => {
    event.preventDefault();
    if (!values.siteLabel.trim() || !values.supportContact.trim()) {
      setNotice("Enter a site label and preview contact before saving.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.supportContact.trim())) {
      setNotice("Enter a valid sample contact email.");
      return;
    }
    onSave({ ...values, siteLabel: values.siteLabel.trim(), supportContact: values.supportContact.trim() });
    setNotice("Preview settings updated in this browser only. No live site settings changed.");
  };

  const reset = () => {
    const resetResult = onReset();
    if (!resetResult?.ok) {
      setShowResetDialog(false);
      setNotice("The browser could not clear demo storage. Review the error above and try again.");
      return;
    }
    setValues(resetResult.settings);
    setShowResetDialog(false);
    setNotice("Demo records were restored to the original sample set in this browser.");
  };

  return (
    <section className="space-y-5">
      <header>
        <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#F5B69E]">Workspace controls · preview</p>
        <h2 className="mt-1 text-2xl font-black sm:text-3xl">Settings</h2>
        <p className="mt-2 max-w-2xl text-xs leading-5 text-[#E9E8F8]/65">These controls affect only the local CMS preview data in this browser. They do not update a live website, email service, account, or server.</p>
      </header>

      <div className="inline-flex rounded-xl border border-[#8DB9F0]/20 bg-[#1A2338] p-1">
        <button type="button" aria-pressed={activeTab === "general"} onClick={() => setActiveTab("general")} className={`rounded-lg px-4 py-2 text-[10px] font-bold ${activeTab === "general" ? "bg-[#FF5A4E] text-[#141B2D]" : "text-[#E9E8F8]/70 hover:bg-[#26334D]"}`}>General preview</button>
        <button type="button" aria-pressed={activeTab === "data"} onClick={() => setActiveTab("data")} className={`rounded-lg px-4 py-2 text-[10px] font-bold ${activeTab === "data" ? "bg-[#FF5A4E] text-[#141B2D]" : "text-[#E9E8F8]/70 hover:bg-[#26334D]"}`}>Demo data</button>
      </div>

      {activeTab === "general" ? (
        <form onSubmit={saveSettings} className="max-w-3xl space-y-5 rounded-2xl border border-[#8DB9F0]/20 bg-[#1A2338] p-4 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-bold">Preview site label<input value={values.siteLabel} onChange={(event) => update("siteLabel", event.target.value)} maxLength={80} required className="mt-2 w-full rounded-xl px-3 py-2.5 text-xs" /></label>
            <label className="text-xs font-bold">Sample support contact<input type="email" value={values.supportContact} onChange={(event) => update("supportContact", event.target.value)} required className="mt-2 w-full rounded-xl px-3 py-2.5 text-xs" /><span className="mt-1 block text-[10px] font-normal text-[#E9E8F8]/50">Use a fictional .test address; no email is sent.</span></label>
            <label className="text-xs font-bold">Display currency<select value={values.displayCurrency} onChange={(event) => update("displayCurrency", event.target.value)} className="mt-2 w-full rounded-xl px-3 py-2.5 text-xs"><option value="INR">INR · display only</option><option value="USD">USD · display only</option><option value="EUR">EUR · display only</option></select></label>
            <label className="text-xs font-bold">Timezone<select value={values.timezone} onChange={(event) => update("timezone", event.target.value)} className="mt-2 w-full rounded-xl px-3 py-2.5 text-xs"><option value="Asia/Kolkata">Asia/Kolkata</option><option value="UTC">UTC</option><option value="America/New_York">America/New_York</option></select></label>
          </div>
          <div className="flex flex-col gap-3 border-t border-[#8DB9F0]/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[10px] leading-4 text-[#E9E8F8]/55">No payment, email, analytics, or identity configuration is connected.</p>
            <button type="submit" disabled={storageBlocked} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF5A4E] px-4 py-2.5 text-xs font-black text-[#141B2D] hover:bg-[#F5B69E] disabled:opacity-40"><Save size={14} /> Save preview settings</button>
          </div>
          <p role="status" aria-live="polite" className="min-h-5 text-[10px] text-[#F5B69E]">{notice}</p>
        </form>
      ) : (
        <div className="max-w-3xl space-y-4">
          <article className="rounded-2xl border border-[#8DB9F0]/20 bg-[#1A2338] p-4 sm:p-6">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8DB9F0]/10 text-[#8DB9F0]"><Database size={18} /></span>
              <div>
                <h3 className="text-sm font-black">Local demo storage</h3>
                <p className="mt-1 text-xs leading-5 text-[#E9E8F8]/65">Course, learner, schedule, and content preview records are stored in this browser's local storage so CRUD changes survive a reload. No passwords, authentication sessions, or real personal data are stored here.</p>
                <p className="mt-3 break-all rounded-lg bg-[#141B2D]/65 px-3 py-2 font-mono text-[10px] text-[#8DB9F0]">Storage key: skillup_admin_cms_preview_v1</p>
              </div>
            </div>
          </article>
          <article className="rounded-2xl border border-[#F5B69E]/25 bg-[#F5B69E]/[0.05] p-4 sm:p-6">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5B69E]/10 text-[#F5B69E]"><ShieldAlert size={18} /></span>
              <div>
                <h3 className="text-sm font-black">Reset demo data</h3>
                <p className="mt-1 text-xs leading-5 text-[#E9E8F8]/65">Replace all local CMS edits with the original fictional sample records. This will not affect authentication or any server because neither is connected.</p>
                <button type="button" onClick={() => setShowResetDialog(true)} className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#F5B69E]/30 px-4 py-2.5 text-xs font-bold text-[#F5B69E] hover:bg-[#F5B69E]/10"><RotateCcw size={14} /> Reset all demo records</button>
              </div>
            </div>
          </article>
          {storageError && <p role="alert" className="rounded-xl border border-amber-300/25 bg-amber-300/[0.06] p-3 text-xs text-amber-100">{storageError}</p>}
          {notice && <p role="status" aria-live="polite" className="text-[10px] text-[#F5B69E]">{notice}</p>}
        </div>
      )}

      {showResetDialog && (
        <AdminModal title="Reset all local demo records?" description="All CMS preview edits in this browser will be replaced with the original fictional sample data." onClose={() => setShowResetDialog(false)} size="max-w-lg">
          <p className="mb-5 text-xs leading-5 text-[#E9E8F8]/70">This includes sample courses, modules, batches, people, enrollments, and website content. No account or authentication data is touched.</p>
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button type="button" onClick={() => setShowResetDialog(false)} className="rounded-xl border border-[#8DB9F0]/25 px-4 py-2.5 text-xs font-bold hover:bg-[#26334D]">Cancel</button>
            <button type="button" onClick={reset} className="rounded-xl bg-[#FF5A4E] px-4 py-2.5 text-xs font-black text-[#141B2D] hover:bg-[#F5B69E]">Reset demo data</button>
          </div>
        </AdminModal>
      )}
    </section>
  );
}

export default AdminSettings;
