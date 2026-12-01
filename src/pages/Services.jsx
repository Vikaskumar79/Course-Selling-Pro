import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Layers,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
  X,
} from "lucide-react";
import { addOnOptions, coursesData } from "../data/platformData";

const TYPING_PHRASES = [
  "Multiple Courses & Add-ons",
  "Custom Learning Bundles",
  "1-on-1 Career Support",
  "Practical Skill Packs",
];

const VALID_COUPONS = {
  SKILL10: {
    code: "SKILL10",
    type: "percent",
    value: 10,
    minAmount: 0,
    label: "10% Extra Off",
  },
  WELCOME200: {
    code: "WELCOME200",
    type: "flat",
    value: 200,
    minAmount: 500,
    label: "₹200 Flat Off",
  },
  FREELANCE500: {
    code: "FREELANCE500",
    type: "flat",
    value: 500,
    minAmount: 2000,
    label: "₹500 Flat Off (Min ₹2,000)",
  },
};

function Services() {
  const [selectedCourses, setSelectedCourses] = useState([coursesData[0].id]);
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [submittedNote, setSubmittedNote] = useState("");

  // Coupon state
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponFeedback, setCouponFeedback] = useState({
    type: "",
    message: "",
  });

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [visibleWordCount, setVisibleWordCount] = useState(1);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const currentWords = TYPING_PHRASES[phraseIndex].split(" ");

  // Word-by-word typing animation with active newly typed word highlight
  useEffect(() => {
    const totalWords = currentWords.length;

    const timer = setTimeout(
      () => {
        if (isPaused) {
          setIsPaused(false);
          setIsDeleting(true);
          return;
        }

        if (!isDeleting) {
          if (visibleWordCount < totalWords) {
            setVisibleWordCount((prev) => prev + 1);
          } else {
            setIsPaused(true);
          }
        } else if (visibleWordCount > 1) {
          setVisibleWordCount((prev) => prev - 1);
        } else {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % TYPING_PHRASES.length);
          setVisibleWordCount(1);
        }
      },
      isPaused ? 1200 : isDeleting ? 95 : 165
    );

    return () => clearTimeout(timer);
  }, [visibleWordCount, isDeleting, isPaused, phraseIndex, currentWords.length]);

  const toggleCourse = (id) => {
    setSelectedCourses((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAddOn = (id) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const coursesTotal = coursesData
    .filter((c) => selectedCourses.includes(c.id))
    .reduce((sum, c) => sum + c.price, 0);

  const addOnsTotal = addOnOptions
    .filter((a) => selectedAddOns.includes(a.id))
    .reduce((sum, a) => sum + a.price, 0);

  const bundleDiscount =
    selectedCourses.length > 1 ? Math.round(coursesTotal * 0.1) : 0;

  const subtotalAfterBundle = Math.max(
    0,
    coursesTotal + addOnsTotal - bundleDiscount
  );

  // Calculate coupon discount dynamically
  let couponDiscount = 0;
  if (appliedCoupon && subtotalAfterBundle >= appliedCoupon.minAmount) {
    couponDiscount =
      appliedCoupon.type === "percent"
        ? Math.round((subtotalAfterBundle * appliedCoupon.value) / 100)
        : Math.min(appliedCoupon.value, subtotalAfterBundle);
  }

  const grandTotal = Math.max(0, subtotalAfterBundle - couponDiscount);

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      setCouponFeedback({
        type: "error",
        message: "Please enter a coupon code first.",
      });
      return;
    }

    const found = VALID_COUPONS[code];
    if (!found) {
      setAppliedCoupon(null);
      setCouponFeedback({
        type: "error",
        message: "Invalid coupon code. Try SKILL10, WELCOME200, or FREELANCE500.",
      });
      return;
    }

    if (subtotalAfterBundle < found.minAmount) {
      setAppliedCoupon(null);
      setCouponFeedback({
        type: "error",
        message: `Minimum order of ₹${found.minAmount.toLocaleString("en-IN")} required for ${found.code}.`,
      });
      return;
    }

    setAppliedCoupon(found);
    setCouponFeedback({
      type: "success",
      message: `Coupon "${found.code}" applied (${found.label})!`,
    });
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponFeedback({ type: "", message: "" });
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    if (selectedCourses.length === 0) {
      setSubmittedNote("Please select at least one course to continue.");
      return;
    }
    const couponPart =
      appliedCoupon && couponDiscount > 0
        ? ` | Coupon (${appliedCoupon.code}): -₹${couponDiscount.toLocaleString("en-IN")}`
        : "";
    setSubmittedNote(
      `Selection preview only: ${selectedCourses.length} course(s) + ${selectedAddOns.length} add-on(s)${couponPart} | Estimated payable: ₹${grandTotal.toLocaleString("en-IN")}. Checkout is not connected; no order has been placed.`
    );
  };

  return (
    <main className="site-page relative isolate min-h-screen overflow-hidden bg-[#141B2D] px-5 pt-10 pb-16 text-[#F4F1EA] md:px-10 md:pt-12" role="main">
      {/* Ambient Powder Blue & Warm Sunset Peach glows */}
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
        {/* HEADER BLOCK */}
        <div className="group/header rounded-3xl bg-transparent p-6 transition-all duration-300 hover:bg-[#1A2338]/90 hover:shadow-xl md:p-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-transparent px-4 py-1 text-xs font-black uppercase tracking-[0.18em] text-[#F5B69E] transition-colors duration-300 group-hover/header:bg-[#E9E8F8] group-hover/header:text-[#141B2D] hover:bg-[#FF5A4E] hover:text-[#141B2D]">
              <Sparkles size={14} />
              Services &amp; Online Training
            </span>

            <h1 className="mt-3 min-h-[3.5rem] text-3xl font-black text-[#F4F1EA] sm:min-h-[4.2rem] sm:text-5xl">
              <span className="mr-2 inline-block text-[#F4F1EA]">
                Online Training,
              </span>
              {currentWords.slice(0, visibleWordCount).map((word, idx) => {
                const isActiveTypedWord =
                  !isDeleting && !isPaused && idx === visibleWordCount - 1;
                return (
                  <span
                    key={`${phraseIndex}-${idx}`}
                    className={`mr-2 inline-block transition-all duration-200 ${
                      isActiveTypedWord
                        ? "scale-105 text-[#FF5A4E]"
                        : "text-[#F5B69E]"
                    }`}
                  >
                    {word}
                  </span>
                );
              })}
              <span className="ml-0.5 inline-block animate-pulse text-[#FF5A4E]">
                |
              </span>
            </h1>

            <p className="mt-2 text-sm leading-6 text-[#E9E8F8]/80 sm:text-base">
              Ek saath multiple courses combine karein (2+ courses par 10%
              bundle savings) aur apni zaroorat ke hisaab se add-on support
              jodein.
            </p>
          </div>
        </div>

        <form onSubmit={handleConfirm} className="mt-8 grid gap-7 lg:grid-cols-12">
          {/* LEFT: MULTIPLE COURSES + ADDONS */}
          <div className="space-y-6 lg:col-span-8">
            {/* MULTIPLE COURSES CARD */}
            <div className="rounded-3xl bg-transparent p-6 transition-all duration-300 hover:bg-[#1A2338] hover:shadow-lg">
              <div className="flex items-center gap-2.5 text-lg font-black text-[#F4F1EA]">
                <Layers size={20} className="text-[#FF5A4E]" />
                Select Multiple Courses
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {coursesData.map((course) => {
                  const active = selectedCourses.includes(course.id);
                  return (
                    <button
                      type="button"
                      key={course.id}
                      onClick={() => toggleCourse(course.id)}
                      className={`group flex flex-col justify-between rounded-2xl p-4.5 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                        active
                          ? "bg-[#E9E8F8] text-[#141B2D] shadow-md shadow-[#FF5A4E]/15"
                          : "bg-transparent text-[#F4F1EA] hover:bg-[#26334D]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p
                            className={`font-black transition-colors duration-200 ${
                              active
                                ? "text-[#141B2D]"
                                : "text-[#F4F1EA] group-hover:text-[#F5B69E]"
                            }`}
                          >
                            {course.title}
                          </p>
                          <p
                            className={`mt-1 text-xs font-medium ${
                              active ? "text-[#141B2D]/75" : "text-[#8DB9F0]"
                            }`}
                          >
                            {course.duration} • {course.sku}
                          </p>
                        </div>
                        <CheckCircle2
                          size={19}
                          className={`shrink-0 transition-transform duration-300 group-hover:scale-110 ${
                            active ? "text-[#FF5A4E]" : "text-[#8DB9F0]/40"
                          }`}
                        />
                      </div>
                      <p className="mt-3.5 text-base font-black text-[#FF5A4E]">
                        ₹{course.price.toLocaleString("en-IN")}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ADD-ON OPTIONS CARD */}
            <div className="rounded-3xl bg-transparent p-6 transition-all duration-300 hover:bg-[#1A2338] hover:shadow-lg">
              <div className="flex items-center gap-2.5 text-lg font-black text-[#F4F1EA]">
                <Plus size={20} className="text-[#FF5A4E]" />
                Add-on Options
              </div>

              <div className="mt-5 space-y-3.5">
                {addOnOptions.map((addon) => {
                  const active = selectedAddOns.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={`group flex cursor-pointer items-center justify-between gap-4 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${
                        active
                          ? "bg-[#E9E8F8] text-[#141B2D] shadow-md shadow-[#FF5A4E]/15"
                          : "bg-transparent text-[#F4F1EA] hover:bg-[#26334D]"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          checked={active}
                          onChange={() => toggleAddOn(addon.id)}
                          className="mt-1 h-4 w-4 accent-[#FF5A4E]"
                        />
                        <div>
                          <p
                            className={`text-sm font-black transition-colors duration-200 ${
                              active
                                ? "text-[#141B2D]"
                                : "text-[#F4F1EA] group-hover:text-[#F5B69E]"
                            }`}
                          >
                            {addon.title}
                          </p>
                          <p
                            className={`mt-0.5 text-xs ${
                              active
                                ? "text-[#141B2D]/75"
                                : "text-[#E9E8F8]/70"
                            }`}
                          >
                            {addon.desc}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 text-sm font-black text-[#FF5A4E]">
                        +₹{addon.price}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: SUMMARY + COUPON CODE */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 rounded-3xl bg-transparent p-6 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1A2338] hover:shadow-2xl">
              <h2 className="text-xl font-black text-[#F4F1EA]">
                Custom Training <span className="text-[#FF5A4E]">Summary</span>
              </h2>

              {/* COUPON CODE SECTION */}
              <div className="mt-5 rounded-2xl bg-[#141B2D]/75 p-4 transition-colors duration-300 hover:bg-[#141B2D]">
                <label className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#F5B69E]">
                  <Tag size={14} className="text-[#FF5A4E]" />
                  Apply Coupon Code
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
                    placeholder="e.g. SKILL10"
                    className="w-full rounded-xl bg-[#26334D]/70 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#F4F1EA] placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-[#E9E8F8]/45 focus:bg-[#26334D] focus:outline-none disabled:opacity-65"
                  />

                  {!appliedCoupon ? (
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="shrink-0 rounded-xl bg-[#E9E8F8] px-4 py-2 text-xs font-extrabold text-[#141B2D] transition-all duration-200 hover:bg-[#F5B69E]"
                    >
                      Apply
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleRemoveCoupon}
                      aria-label="Remove coupon"
                      className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#FF5A4E]/20 px-3 py-2 text-xs font-extrabold text-[#FF5A4E] transition-all duration-200 hover:bg-[#FF5A4E] hover:text-[#141B2D]"
                    >
                      <X size={14} />
                      Remove
                    </button>
                  )}
                </div>

                {/* Quick coupon chips */}
                {!appliedCoupon && (
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    {Object.keys(VALID_COUPONS).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => {
                          setCouponInput(code);
                          setCouponFeedback({ type: "", message: "" });
                        }}
                        className="rounded-full bg-[#26334D] px-2.5 py-1 text-[10px] font-bold text-[#8DB9F0] transition-colors hover:bg-[#FF5A4E] hover:text-[#141B2D]"
                      >
                        {code}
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

              {/* PRICE BREAKDOWN */}
              <div className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between text-[#E9E8F8]/80">
                  <span>Courses ({selectedCourses.length})</span>
                  <span className="font-bold text-[#F4F1EA]">
                    ₹{coursesTotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between text-[#E9E8F8]/80">
                  <span>Add-ons ({selectedAddOns.length})</span>
                  <span className="font-bold text-[#F4F1EA]">
                    ₹{addOnsTotal.toLocaleString("en-IN")}
                  </span>
                </div>
                {bundleDiscount > 0 && (
                  <div className="flex justify-between font-bold text-[#F5B69E]">
                    <span>Multi-Course Discount (10%)</span>
                    <span>-₹{bundleDiscount.toLocaleString("en-IN")}</span>
                  </div>
                )}
                {appliedCoupon && couponDiscount > 0 && (
                  <div className="flex justify-between font-bold text-[#8DB9F0]">
                    <span>Coupon ({appliedCoupon.code})</span>
                    <span>-₹{couponDiscount.toLocaleString("en-IN")}</span>
                  </div>
                )}
                <div className="flex justify-between pt-3.5 text-base font-black text-[#F4F1EA]">
                  <span>Total</span>
                  <span className="text-lg text-[#FF5A4E]">
                    ₹{grandTotal.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5A4E] py-3.5 text-sm font-extrabold text-[#141B2D] shadow-lg shadow-[#FF5A4E]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F5B69E]"
              >
                <ShoppingBag size={18} />
                Proceed with Selection
              </button>

              {submittedNote && (
                <p className="mt-4 rounded-xl bg-[#26334D] p-3.5 text-xs font-semibold text-[#F5B69E]">
                  {submittedNote}
                </p>
              )}
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}

export default Services;