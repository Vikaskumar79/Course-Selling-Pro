import { Link } from "react-router-dom";
import { GraduationCap, ShieldAlert } from "lucide-react";

function DashboardPreviewLinks() {
  return (
    <section
      aria-label="Dashboard previews"
      className="mx-auto mb-6 grid max-w-[1380px] gap-3 sm:grid-cols-2"
    >
      <Link
        to="/dashboard-preview"
        className="group flex items-center gap-3 rounded-2xl border border-[#8DB9F0]/25 bg-[#1A2338] p-4 transition hover:border-[#F5B69E]/60 hover:bg-[#202D46]"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8DB9F0]/10 text-[#8DB9F0]">
          <GraduationCap size={19} aria-hidden="true" />
        </span>
        <span>
          <span className="block text-sm font-extrabold text-[#F4F1EA] group-hover:text-[#F5B69E]">
            Student Dashboard Preview
          </span>
          <span className="mt-1 block text-xs text-[#E9E8F8]/60">
            Fictional learning data · No sign-in
          </span>
        </span>
      </Link>
      <Link
        to="/admin-preview"
        className="group flex items-center gap-3 rounded-2xl border border-[#8DB9F0]/25 bg-[#1A2338] p-4 transition hover:border-[#F5B69E]/60 hover:bg-[#202D46]"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5B69E]/10 text-[#F5B69E]">
          <ShieldAlert size={18} aria-hidden="true" />
        </span>
        <span>
          <span className="block text-sm font-extrabold text-[#F4F1EA] group-hover:text-[#F5B69E]">
            Admin Dashboard Preview
          </span>
          <span className="mt-1 block text-xs text-[#E9E8F8]/60">
            Fictional management data · Not authorization
          </span>
        </span>
      </Link>
    </section>
  );
}

export default DashboardPreviewLinks;
