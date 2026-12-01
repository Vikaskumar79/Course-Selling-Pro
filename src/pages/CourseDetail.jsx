import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Layers,
  ShieldCheck,
  Sparkles,
  Tag,
  X,
} from "lucide-react";
import { coursesData } from "../data/platformData";

const COUPONS_STORAGE_KEY = "sa_coupons";

const DEFAULT_COUPONS = [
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

function getAvailableCoupons() {
  try {
    const raw = localStorage.getItem(COUPONS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.filter((c) => c.active !== false);
    }
  } catch {
    // fallback to defaults
  }
  return DEFAULT_COUPONS.filter((c) => c.active);
}

function CourseDetail() {
  const { id } = useParams();
  const course = coursesData.find((item) => item.id === id);

  const [availableCoupons, setAvailableCoupons] = useState(() =>
    getAvailableCoupons()
  );
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponFeedback, setCouponFeedback] = useState({
    type: "",
    message: "",
  });
  const [enrollMessage, setEnrollMessage] = useState("");

  useEffect(() => {
    const syncCoupons = () => setAvailableCoupons(getAvailableCoupons());
    window.addEventListener("sa-coupons-change", syncCoupons);
    window.addEventListener("storage", syncCoupons);
    return () => {
      window.removeEventListener("sa-coupons-change", syncCoupons);
      window.removeEventListener("storage", syncCoupons);
    };
  }, []);

  useEffect(() => {
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponFeedback({ type: "", message: "" });
    setEnrollMessage("");
  }, [course?.id]);

  const basePrice = Number(course?.price) || 0;

  let discountAmount = 0;
  if (appliedCoupon && basePrice >= (Number(appliedCoupon.minAmount) || 0)) {
    discountAmount =
      appliedCoupon.type === "percent"
        ? Math.round((basePrice * Number(appliedCoupon.value)) / 100)
        : Math.min(Number(appliedCoupon.value), basePrice);
  }

  const finalPrice = Math.max(0, basePrice - discountAmount);

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      setCouponFeedback({
        type: "error",
        message: "Please enter a coupon code first.",
      });
      return;
    }

    const found = availableCoupons.find(
      (item) => item.code.toUpperCase() === code
    );

    if (!found) {
      setAppliedCoupon(null);
      setCouponFeedback({
        type: "error",
        message: "Invalid or inactive coupon code.",
      });
      return;
    }

    const minReq = Number(found.minAmount) || 0;
    if (basePrice < minReq) {
      setAppliedCoupon(null);
      setCouponFeedback({
        type: "error",
        message: `Minimum course price of ₹${minReq.toLocaleString("en-IN")} required for ${found.code}.`,
      });
      return;
    }

    setAppliedCoupon(found);
    setCouponFeedback({
      type: "success",
      message: `Coupon "${found.code}" applied (${found.label || `${found.value} off`})!`,
    });
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponFeedback({ type: "", message: "" });
  };

  const handleEnroll = () => {
    setEnrollMessage(
      "Enrollment is not connected to checkout yet. No order has been placed."
    );
  };

  if (!course) {
    return (
      <main className="site-page min-h-[65vh] px-5 py-16 text-[#F4F1EA] md:px-10" role="main">
        <div className="mx-auto max-w-3xl rounded-3xl border border-[#8DB9F0]/25 bg-[#1A2338] p-8 text-center shadow-xl">
          <h1 className="text-3xl font-black">Course not found</h1>
          <p className="mt-3 text-sm text-[#E9E8F8]/80">
            This course ID does not match an available course.
          </p>
          <Link
            to="/courses"
            className="mt-6 inline-flex rounded-full bg-[#FF5A4E] px-5 py-3 text-sm font-bold text-[#141B2D]"
          >
            Browse courses
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="site-page relative isolate min-h-screen overflow-hidden bg-[#141B2D] px-5 pt-10 pb-16 text-[#F4F1EA] md:px-10 md:pt-12" role="main">
      <div
        className="pointer-events-none absolute -top-24 -left-24 -z-10 h-96 w-[520px] rounded-full opacity-35 blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, #8DB9F0 0%, rgba(141,185,240,0) 72%)",
        }}
      />
      <div
        className="pointer-events-none absolute top-16 right-[6%] -z-10 h-96 w-[480px] rounded-full opacity-35 blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, #F5B69E 0%, #FF5A4E 48%, rgba(255,90,78,0) 76%)",
        }}
      />

      <div className="mx-auto max-w-[1380px]">
        <Link
          to="/courses"
          className="inline-flex items-center gap-2 rounded-full bg-transparent px-4 py-2 text-xs font-bold text-[#F4F1EA] transition-all duration-200 hover:bg-[#1A2338] hover:text-[#F5B69E]"
        >
          <ArrowLeft size={15} />
          Back to Courses
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          {/* COURSE DETAILS */}
          <div className="space-y-6 rounded-3xl bg-transparent p-6 transition-all duration-300 hover:bg-[#1A2338]/90 hover:shadow-xl md:p-8 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#26334D] px-4 py-1 text-xs font-black uppercase tracking-wider text-[#F5B69E]">
              <Sparkles size={13} />
              {course.sku || "Course Track"}
            </span>

            <h1 className="text-3xl font-black text-[#F4F1EA] sm:text-4xl">
              {course.title}
            </h1>

            <p className="text-sm leading-7 text-[#E9E8F8]/80 sm:text-base">
              {course.about ||
                course.shortDesc ||
                "Structured practical modules, real-world exercises, and mentor guidance to build job-ready skills."}
            </p>

            <div className="flex flex-wrap gap-4 text-xs font-bold text-[#8DB9F0] sm:text-sm">
              <span className="inline-flex items-center gap-2 rounded-xl bg-[#26334D]/70 px-4 py-2.5">
                <Clock size={16} className="text-[#FF5A4E]" />
                Duration: {course.duration}
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl bg-[#26334D]/70 px-4 py-2.5">
                <Layers size={16} className="text-[#FF5A4E]" />
                Practical &amp; Guided
              </span>
            </div>

            <div className="space-y-3 pt-2">
              {[
                "Step-by-step training modules & resources",
                "Practical execution & workflow practice",
                "Completion & career readiness support",
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-2.5 text-sm font-semibold text-[#F4F1EA]"
                >
                  <CheckCircle2 size={17} className="shrink-0 text-[#FF5A4E]" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CHECKOUT & COUPON CARD */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-transparent p-6 transition-all duration-300 hover:bg-[#1A2338] hover:shadow-2xl md:p-8">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#8DB9F0]">
                  Course Fee
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#F5B69E]">
                  <ShieldCheck size={15} className="text-[#FF5A4E]" />
                  Instant Access
                </span>
              </div>

              <div className="mt-2 flex items-baseline gap-3">
                <span className="text-3xl font-black text-[#FF5A4E]">
                  ₹{finalPrice.toLocaleString("en-IN")}
                </span>
                {discountAmount > 0 && (
                  <span className="text-sm font-bold text-[#E9E8F8]/55 line-through">
                    ₹{basePrice.toLocaleString("en-IN")}
                  </span>
                )}
              </div>

              {/* COUPON BOX */}
              <div className="mt-6 rounded-2xl bg-[#141B2D]/80 p-4">
                <label className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#F5B69E]">
                  <Tag size={14} className="text-[#FF5A4E]" />
                  Have a Coupon Code?
                </label>

                <div className="mt-2.5 flex items-center gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    disabled={Boolean(appliedCoupon)}
                    onChange={(e) => {
                      setCouponInput(e.target.value.toUpperCase());
                      if (couponFeedback.message) {
                        setCouponFeedback({ type: "", message: "" });
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleApplyCoupon();
                      }
                    }}
                    placeholder="Enter coupon code"
                    className="w-full rounded-xl bg-[#26334D]/75 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#F4F1EA] placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-[#E9E8F8]/45 focus:bg-[#26334D] focus:outline-none disabled:opacity-65"
                  />

                  {!appliedCoupon ? (
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="shrink-0 rounded-xl bg-[#E9E8F8] px-4 py-2 text-xs font-extrabold text-[#141B2D] transition-colors hover:bg-[#F5B69E]"
                    >
                      Apply
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleRemoveCoupon}
                      className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#FF5A4E]/20 px-3 py-2 text-xs font-extrabold text-[#FF5A4E] transition-colors hover:bg-[#FF5A4E] hover:text-[#141B2D]"
                    >
                      <X size={14} />
                      Remove
                    </button>
                  )}
                </div>

                {!appliedCoupon && availableCoupons.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {availableCoupons.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => {
                          setCouponInput(c.code);
                          setCouponFeedback({ type: "", message: "" });
                        }}
                        className="rounded-full bg-[#26334D] px-2.5 py-1 text-[10px] font-bold text-[#8DB9F0] transition-colors hover:bg-[#FF5A4E] hover:text-[#141B2D]"
                      >
                        {c.code}
                      </button>
                    ))}
                  </div>
                )}

                {couponFeedback.message && (
                  <p
                    className={`mt-2 text-[11px] font-semibold ${
                      couponFeedback.type === "success"
                        ? "text-[#8DB9F0]"
                        : "text-[#FF5A4E]"
                    }`}
                  >
                    {couponFeedback.message}
                  </p>
                )}
              </div>

              {/* BREAKDOWN */}
              <div className="mt-5 space-y-2.5 text-sm">
                <div className="flex justify-between text-[#E9E8F8]/80">
                  <span>Course Price</span>
                  <span className="font-bold text-[#F4F1EA]">
                    ₹{basePrice.toLocaleString("en-IN")}
                  </span>
                </div>

                {appliedCoupon && discountAmount > 0 && (
                  <div className="flex justify-between font-bold text-[#8DB9F0]">
                    <span>Discount ({appliedCoupon.code})</span>
                    <span>-₹{discountAmount.toLocaleString("en-IN")}</span>
                  </div>
                )}

                <div className="flex justify-between pt-3 text-base font-black text-[#F4F1EA]">
                  <span>Payable Amount</span>
                  <span className="text-[#FF5A4E]">
                    ₹{finalPrice.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleEnroll}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5A4E] py-3.5 text-sm font-extrabold text-[#141B2D] shadow-lg shadow-[#FF5A4E]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F5B69E]"
              >
                Enroll Now
                <ArrowRight size={17} />
              </button>

              {enrollMessage && (
                <p className="mt-4 rounded-xl bg-[#26334D] p-3.5 text-xs font-semibold text-[#F5B69E]">
                  {enrollMessage}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default CourseDetail;