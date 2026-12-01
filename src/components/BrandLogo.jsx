function BrandLogo({ compact = false }) {
  return (
    <div className="group/logo inline-flex items-center select-none text-[#F4F1EA] transition-transform duration-300 hover:scale-[1.03]">
      <svg
        aria-hidden="true"
        viewBox="0 0 42 36"
        className={`${compact ? "h-8 w-9" : "h-10 w-11"} shrink-0 text-[#FF5A4E]`}
        fill="none"
      >
        <path
          d="M4 7c7 0 7 6 14 6s7-6 14-6m-28 11c7 0 7 6 14 6s7-6 14-6m-28 11c7 0 7 6 14 6s7-6 14-6"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="4"
        />
      </svg>
      <span className="ml-2 flex flex-col leading-none">
        <span className={`${compact ? "text-xl" : "text-2xl"} font-black tracking-tight`}>
          Skill <span className="text-[#FF5A4E]">Up</span>
        </span>
        <span className="mt-1 text-[9px] font-semibold tracking-wide text-[#E9E8F8]/75">
          Learn. Practice. Grow.
        </span>
      </span>
    </div>
  );
}

export default BrandLogo;