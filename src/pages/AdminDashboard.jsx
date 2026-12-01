import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LogOut,
  Percent,
  Plus,
  ShieldCheck,
  Tag,
  Trash2,
} from "lucide-react";
import { clearAuthSession, getAuthSession } from "../utils/auth";

const COUPONS_STORAGE_KEY = "sa_coupons";

const INITIAL_COUPONS = [
  {
    code: "SKILL10",
    type: "percent",
    value: 10,
    minAmount: 0,
    label: "10% Extra Off",
    active: true,
  },
  {
    code: "WELCOME200",
    type: "flat",
    value: 200,
    minAmount: 500,
    label: "₹200 Flat Off",
    active: true,
  },
  {
    code: "FREELANCE500",
    type: "flat",
    value: 500,
    minAmount: 2000,
    label: "₹500 Flat Off (Min ₹2,000)",
    active: true,
  },
];

function loadCoupons() {
  try {
    const raw = localStorage.getItem(COUPONS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
    localStorage.setItem(COUPONS_STORAGE_KEY, JSON.stringify(INITIAL_COUPONS));
    return INITIAL_COUPONS;
  } catch {
    return INITIAL_COUPONS;
  }
}

export function CouponManager() {
  const [coupons, setCoupons] = useState(() => loadCoupons());
  const [code, setCode] = useState("");
  const [type, setType] = useState("percent");
  const [value, setValue] = useState("");
  const [minAmount, setMinAmount] = useState("0");
  const [feedback, setFeedback] = useState("");

  const persistCoupons = (nextList) => {
    try {
      localStorage.setItem(COUPONS_STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      setFeedback("Coupons could not be saved in this browser.");
      return false;
    }
    setCoupons(nextList);
    window.dispatchEvent(new Event("sa-coupons-change"));
    return true;
  };

  const handleAddCoupon = (e) => {
    e.preventDefault();
    setFeedback("");

    const cleanCode = code.trim().toUpperCase().replace(/\s+/g, "");
    const numValue = Number(value);
    const numMin = Math.max(0, Number(minAmount) || 0);

    if (!cleanCode) {
      setFeedback("Coupon code daalna zaroori hai.");
      return;
    }

    if (!numValue || numValue <= 0) {
      setFeedback("Valid discount value daalein.");
      return;
    }

    if (type === "percent" && numValue > 90) {
      setFeedback("Percentage discount 90% se zyada nahi ho sakta.");
      return;
    }

    const label =
      type === "percent"
        ? `${numValue}% Extra Off${numMin > 0 ? ` (Min ₹${numMin.toLocaleString("en-IN")})` : ""}`
        : `₹${numValue.toLocaleString("en-IN")} Flat Off${numMin > 0 ? ` (Min ₹${numMin.toLocaleString("en-IN")})` : ""}`;

    const newCoupon = {
      code: cleanCode,
      type,
      value: numValue,
      minAmount: numMin,
      label,
      active: true,
    };

    const filtered = coupons.filter((item) => item.code !== cleanCode);
    if (!persistCoupons([newCoupon, ...filtered])) return;

    setCode("");
    setValue("");
    setMinAmount("0");
    setFeedback(
      `Coupon "${cleanCode}" saved in this browser only; it is not stored on a server.`
    );
  };

  const toggleActive = (targetCode) => {
    const updated = coupons.map((item) =>
      item.code === targetCode ? { ...item, active: !item.active } : item
    );
    if (persistCoupons(updated)) {
      setFeedback(
        "Coupon status changed in this browser only; it is not stored on a server."
      );
    }
  };

  const deleteCoupon = (targetCode) => {
    const updated = coupons.filter((item) => item.code !== targetCode);
    if (persistCoupons(updated)) {
      setFeedback(
        "Coupon removed in this browser only; it is not stored on a server."
      );
    }
  };

  return (
    <div className="rounded-3xl bg-[#1A2338] p-6 shadow-xl md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#26334D] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-[#F5B69E]">
            <Tag size={13} className="text-[#FF5A4E]" />
            Coupon Manager
          </span>
          <h2 className="mt-2 text-2xl font-black text-[#F4F1EA]">
            Manage <span className="text-[#FF5A4E]">Discount Coupons</span>
          </h2>
        </div>
        <span className="text-xs font-bold text-[#8DB9F0]">
          Active: {coupons.filter((c) => c.active).length} / {coupons.length}
        </span>
      </div>

      <p className="mt-3 text-xs font-semibold text-[#F5B69E]">
        Demo only: coupon changes are stored in this browser and are not shared
        or synced to a server.
      </p>

      {/* CREATE COUPON FORM */}
      <form
        onSubmit={handleAddCoupon}
        className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
      >
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          placeholder="Coupon Code (e.g. SAVE25)"
          className="rounded-xl bg-[#141B2D] px-3.5 py-2.5 text-xs font-bold uppercase text-[#F4F1EA] placeholder:font-normal placeholder:normal-case placeholder:text-[#E9E8F8]/45 focus:outline-none"
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="rounded-xl bg-[#141B2D] px-3.5 py-2.5 text-xs font-bold text-[#F4F1EA] focus:outline-none"
        >
          <option value="percent">Percentage (%)</option>
          <option value="flat">Flat Amount (₹)</option>
        </select>

        <input
          type="number"
          min="1"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={type === "percent" ? "Discount % (e.g. 15)" : "Amount ₹ (e.g. 300)"}
          className="rounded-xl bg-[#141B2D] px-3.5 py-2.5 text-xs font-bold text-[#F4F1EA] placeholder:font-normal placeholder:text-[#E9E8F8]/45 focus:outline-none"
        />

        <input
          type="number"
          min="0"
          value={minAmount}
          onChange={(e) => setMinAmount(e.target.value)}
          placeholder="Min Order ₹ (0)"
          className="rounded-xl bg-[#141B2D] px-3.5 py-2.5 text-xs font-bold text-[#F4F1EA] placeholder:font-normal placeholder:text-[#E9E8F8]/45 focus:outline-none"
        />

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#FF5A4E] px-4 py-2.5 text-xs font-extrabold text-[#141B2D] transition-colors hover:bg-[#F5B69E]"
        >
          <Plus size={15} />
          Add Coupon
        </button>
      </form>

      {feedback && (
        <p className="mt-3 text-xs font-semibold text-[#8DB9F0]">{feedback}</p>
      )}

      {/* COUPONS LIST */}
      <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {coupons.map((item) => (
          <div
            key={item.code}
            className="flex items-center justify-between gap-3 rounded-2xl bg-[#141B2D] p-4 transition-colors hover:bg-[#26334D]"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 text-sm font-black text-[#F5B69E]">
                  <Percent size={13} className="text-[#FF5A4E]" />
                  {item.code}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    item.active
                      ? "bg-[#8DB9F0]/20 text-[#8DB9F0]"
                      : "bg-[#FF5A4E]/20 text-[#FF5A4E]"
                  }`}
                >
                  {item.active ? "Active" : "Paused"}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#E9E8F8]/75">
                {item.label ||
                  (item.type === "percent"
                    ? `${item.value}% Off`
                    : `₹${item.value} Off`)}
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => toggleActive(item.code)}
                className="rounded-lg bg-[#26334D] px-2.5 py-1.5 text-[11px] font-bold text-[#F4F1EA] transition-colors hover:bg-[#E9E8F8] hover:text-[#141B2D]"
              >
                {item.active ? "Pause" : "Enable"}
              </button>
              <button
                type="button"
                onClick={() => deleteCoupon(item.code)}
                aria-label={`Delete ${item.code}`}
                className="rounded-lg bg-[#26334D] p-1.5 text-[#FF5A4E] transition-colors hover:bg-[#FF5A4E] hover:text-[#141B2D]"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminDashboard() {
  const navigate = useNavigate();
  const [session, setSession] = useState(() => getAuthSession());

  useEffect(() => {
    const sync = () => setSession(getAuthSession());
    window.addEventListener("sa-auth-change", sync);
    return () => window.removeEventListener("sa-auth-change", sync);
  }, []);

  const handleLogout = () => {
    clearAuthSession();
    navigate("/login", { replace: true });
  };

  return (
    <main className="site-page min-h-screen bg-[#141B2D] px-5 pt-8 pb-16 text-[#F4F1EA] md:px-10" role="main">
      <div className="mx-auto max-w-[1380px] space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#1A2338] p-6 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF5A4E] text-[#141B2D]">
              <ShieldCheck size={24} />
          </div>
            <div>
              <h1 className="text-2xl font-black text-[#F4F1EA]">
                Admin <span className="text-[#FF5A4E]">Panel</span>
              </h1>
              <p className="text-xs text-[#8DB9F0]">
                {session?.name || "Admin"} ({session?.email || "admin@skillup.local"})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-xl bg-[#E9E8F8] px-4 py-2.5 text-xs font-extrabold text-[#141B2D] transition-colors hover:bg-[#F5B69E]"
          >
            <LogOut size={15} />
            Logout
          </button>
        </div>

        <CouponManager />
      </div>
    </main>
  );
}

export default AdminDashboard;