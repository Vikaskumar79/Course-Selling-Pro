import { useState } from "react";
import { BriefcaseBusiness, Users } from "lucide-react";
import AdminCollectionManager from "./AdminCollectionManager";

function PlacementsManagement({ data, onSave, onDelete, storageBlocked }) {
  const [activeTab, setActiveTab] = useState("opportunities");
  const studentOptions = data.students.map((student) => ({ value: student.id, label: student.fullName }));
  const opportunityOptions = data.placements.map((item) => ({ value: item.id, label: `${item.title} · ${item.company}` }));

  const opportunityFields = [
    { key: "title", label: "Opportunity title", required: true, maxLength: 140 },
    { key: "type", label: "Opportunity type", type: "select", options: ["Internship", "Placement", "Workshop", "Other"].map((item) => ({ value: item, label: item })) },
    { key: "company", label: "Fictional/sample organization", required: true, maxLength: 100 },
    { key: "location", label: "Location label", maxLength: 100 },
    { key: "description", label: "Description · preview", type: "textarea", maxLength: 1200 },
    { key: "status", label: "Preview status", type: "select", required: true, defaultValue: "Draft", options: ["Draft", "Open", "Paused", "Closed"].map((item) => ({ value: item, label: item })) },
  ];
  const opportunityColumns = [
    { key: "title", label: "Opportunity" },
    { key: "company", label: "Organization · sample" },
    { key: "type", label: "Type" },
    { key: "location", label: "Location" },
    { key: "status", label: "Status", badge: true },
  ];

  const applicationFields = [
    { key: "studentId", label: "Candidate sample", type: "select", required: true, options: studentOptions },
    { key: "opportunityId", label: "Opportunity", type: "select", required: true, options: opportunityOptions },
    { key: "appliedOn", label: "Sample application date", type: "date", required: true },
    { key: "status", label: "Pipeline stage · demo", type: "select", required: true, defaultValue: "New", options: ["New", "Screening", "Interview", "Shortlisted", "Hired · demo", "Closed · demo"].map((item) => ({ value: item, label: item })) },
    { key: "notes", label: "Internal preview note", type: "textarea", maxLength: 500, helpText: "Fictional note only; do not enter real applicant information." },
  ];
  const applicationColumns = [
    { key: "studentId", label: "Candidate", render: (record) => data.students.find((item) => item.id === record.studentId)?.fullName ?? "Not linked" },
    { key: "opportunityId", label: "Opportunity", render: (record) => data.placements.find((item) => item.id === record.opportunityId)?.title ?? "Not linked" },
    { key: "appliedOn", label: "Applied · sample" },
    { key: "status", label: "Pipeline stage", badge: true },
  ];

  return (
    <section className="space-y-5">
      <header>
        <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#F5B69E]">Career operations · preview</p>
        <h2 className="mt-1 text-2xl font-black sm:text-3xl">Placements & applications</h2>
        <p className="mt-2 max-w-3xl text-xs leading-5 text-[#E9E8F8]/65">Sample opportunity listings and fictional candidate pipeline records. No job is published, employer is contacted, or application is submitted.</p>
      </header>

      <div className="inline-flex max-w-full overflow-x-auto rounded-xl border border-[#8DB9F0]/20 bg-[#1A2338] p-1">
        <button type="button" aria-pressed={activeTab === "opportunities"} onClick={() => setActiveTab("opportunities")} className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-[10px] font-bold ${activeTab === "opportunities" ? "bg-[#FF5A4E] text-[#141B2D]" : "text-[#E9E8F8]/70 hover:bg-[#26334D]"}`}><BriefcaseBusiness size={13} /> Opportunities ({data.placements.length})</button>
        <button type="button" aria-pressed={activeTab === "applications"} onClick={() => setActiveTab("applications")} className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-[10px] font-bold ${activeTab === "applications" ? "bg-[#FF5A4E] text-[#141B2D]" : "text-[#E9E8F8]/70 hover:bg-[#26334D]"}`}><Users size={13} /> Applications ({data.applications.length})</button>
      </div>

      {activeTab === "opportunities" ? (
        <AdminCollectionManager
          title="Opportunity listings"
          description="Manage sample internship and placement information in this browser-only preview."
          entityLabel="opportunity"
          records={data.placements}
          fields={opportunityFields}
          columns={opportunityColumns}
          onSave={(record) => onSave("placements", record)}
          onDelete={(record) => onDelete("placements", record)}
          storageBlocked={storageBlocked}
          onView={() => {}}
        />
      ) : (
        <AdminCollectionManager
          title="Candidate applications"
          description="Search, filter, and edit fictional pipeline stages. No notification or employer workflow is connected."
          entityLabel="application"
          records={data.applications}
          fields={applicationFields}
          columns={applicationColumns}
          onSave={(record) => onSave("applications", record)}
          onDelete={(record) => onDelete("applications", record)}
          storageBlocked={storageBlocked}
          onView={() => {}}
          getSearchText={(record) => {
            const student = data.students.find((item) => item.id === record.studentId);
            const opportunity = data.placements.find((item) => item.id === record.opportunityId);
            return `${student?.fullName ?? ""} ${opportunity?.title ?? ""} ${opportunity?.company ?? ""} ${record.status} ${record.appliedOn}`;
          }}
        />
      )}
    </section>
  );
}

export default PlacementsManagement;
