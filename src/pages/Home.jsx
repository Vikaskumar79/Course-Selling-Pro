import { Link } from "react-router-dom";
import {
  ArrowRight, Award, BarChart3, Briefcase, GraduationCap,
  Handshake, Headphones, Laptop, PhoneCall, Play, Trophy
} from "lucide-react";

const BG = "/skillup-hero-office-background.jpg";
const HERO = "/file_00000000a80881fdbbb6d257c14b026b.png";

const learning = [
  { title: "Digital Sales", icon: BarChart3 },
  { title: "Customer Handling", icon: Headphones },
  { title: "Telecalling", icon: PhoneCall },
  { title: "Telesales", icon: Handshake },
];
const steps = [
  { title: "1. Learn", desc: "Watch easy training modules", icon: GraduationCap },
  { title: "2. Practice", desc: "Work on real leads using our CRM", icon: Laptop },
  { title: "3. Grow", desc: "Achieve targets & get certified", icon: Trophy },
  { title: "4. Get Opportunity", desc: "Receive offer & experience letter", icon: Briefcase },
];
const courses = [
  { title: "Digital Sales Certification Course", desc: "Explore available training options and modules related to digital sales.", image: HERO },
  { title: "Customer Handling Mastery Course", desc: "Browse the training catalogue for available customer communication modules.", image: BG },
  { title: "Telecalling Expert Course", desc: "Explore available training options related to calling and customer support.", image: HERO },
  { title: "Telesales Pro Course", desc: "Browse the catalogue for available sales and communication training.", image: BG },
];
const highlights = [
  { title: "Practical Training", detail: "with Real Leads", icon: GraduationCap },
  { title: "Career Opportunities", detail: "with Offer Letter", icon: Briefcase },
  { title: "Experienced Letter", detail: "After Completion", icon: Award },
];
const testimonials = [
  ["Priya Sharma", "Skill Up helped me get my first job in Digital Sales. The training is amazing!"],
  ["Rohit Verma", "Best platform for career growth. Highly recommended!"],
  ["Sneha Patel", "Easy to learn, great support and real opportunities!"],
];
const faqs = [
  ["Is this course suitable for freshers?", "Yes. The training starts with fundamentals and builds practical, job-ready skills step by step."],
  ["What kind of job opportunities will I get?", "You can prepare for roles in digital sales, telecalling, telesales, customer handling and support."],
  ["Do I get a certificate?", "Course completion and certification details are shared with learners for the relevant program."],
  ["Can I access the course on mobile?", "Yes. The website and learning material are designed to work across desktop and mobile screens."],
];

function SectionHeading({ title, subtitle, accent = false }) {
  return (
    <div className="mx-auto mb-7 max-w-3xl text-center">
      <div className="mx-auto mb-2 flex max-w-xl items-center gap-4">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#8DB9F0]/70 to-[#FF7C8C]" />
        <span className="h-1 w-12 rounded-full bg-gradient-to-r from-[#FF665D] to-[#FFC09B] shadow-[0_0_16px_rgba(255,102,93,.7)]" />
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#8DB9F0]/70 to-[#FF7C8C]" />
      </div>
      <h2 className={`text-2xl font-black tracking-tight sm:text-3xl md:text-4xl ${accent ? "text-[#FF8A78]" : "text-[#F4F1EA]"}`}>
        {title}
      </h2>
      {subtitle && <p className="mt-1.5 text-sm font-medium text-[#DCE4F4] sm:text-base">{subtitle}</p>}
    </div>
  );
}

function WaveDivider({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 94"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-12 w-full overflow-visible sm:h-16 ${className}`}
    >
      <path d="M-20 52 C170 4 300 88 505 50 S855 12 1060 47 S1280 78 1460 25" fill="none" stroke="#8DB9F0" strokeOpacity=".14" strokeWidth="22" />
      <path d="M-20 52 C170 4 300 88 505 50 S855 12 1060 47 S1280 78 1460 25" fill="none" stroke="#8DB9F0" strokeOpacity=".88" strokeWidth="3" />
      <path d="M-20 68 C180 24 320 96 525 64 S860 33 1070 62 S1280 84 1460 47" fill="none" stroke="#FF6C79" strokeOpacity=".18" strokeWidth="14" />
      <path d="M-20 68 C180 24 320 96 525 64 S860 33 1070 62 S1280 84 1460 47" fill="none" stroke="#FF6C79" strokeOpacity=".72" strokeWidth="2" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="site-page relative isolate overflow-hidden bg-[#06132D] text-[#F4F1EA]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_10%_9%,rgba(55,111,205,.18),transparent_35%),radial-gradient(ellipse_at_92%_30%,rgba(239,82,111,.12),transparent_28%),linear-gradient(180deg,#07152f_0%,#06132d_48%,#091936_100%)]" />

      <section className="relative isolate min-h-[540px] overflow-hidden sm:min-h-[570px] lg:min-h-[350px]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-3 -z-10 h-80 w-80 rounded-full bg-[#FF6380]/20 blur-[90px] sm:h-[430px] sm:w-[430px]" />
        <div className="absolute inset-y-0 right-0 -z-10 w-full sm:w-[72%] lg:w-[59%]">
          <img
            src={HERO}
            alt=""
            className="h-full w-full object-cover object-[70%_center] opacity-40 sm:opacity-65 lg:opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#06132D]/35 via-[#06132D]/45 to-[#06132D] sm:bg-gradient-to-r sm:from-[#06132D] sm:via-[#06132D]/55 sm:to-[#06132D]/5 lg:via-[#06132D]/30" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_72%_45%,rgba(83,141,238,.28),transparent_34%),radial-gradient(ellipse_at_87%_74%,rgba(255,104,121,.2),transparent_30%)]" />

        <div className="relative mx-auto flex min-h-[540px] max-w-[1240px] items-center px-5 pb-14 pt-10 sm:min-h-[570px] sm:px-8 lg:min-h-[350px] lg:px-16 lg:py-8">
          <div className="relative z-10 max-w-[570px] space-y-3 sm:space-y-4">
            <span className="inline-flex rounded-full border border-white/50 bg-gradient-to-r from-[#F5F0FF] to-[#DDE9FF] px-4 py-1.5 text-xs font-black text-[#10234B] shadow-[0_0_18px_rgba(193,204,255,.28)] sm:text-sm">
              India’s Most Practical Training Platform
            </span>
            <h1 className="flex items-center gap-3 text-6xl font-black leading-[.94] tracking-tight text-white sm:text-7xl lg:text-[76px]">
              Skill <span className="bg-gradient-to-r from-[#FF7D79] via-[#FF665D] to-[#FFAA83] bg-clip-text text-transparent">Up</span>
              <span aria-hidden="true" className="inline-block text-[#FF735E] drop-shadow-[0_0_20px_rgba(255,100,83,.4)]">↗</span>
            </h1>
            <h2 className="max-w-[540px] text-[25px] font-extrabold leading-[1.13] text-white sm:text-[30px] lg:text-[32px]">
              Learn Digital Sales Skills,<br />
              Build Your <span className="text-[#FF8A78] underline decoration-[#FF8A78] decoration-2 underline-offset-4">Career!</span>
            </h2>
            <p className="max-w-[450px] text-sm leading-6 text-[#F5F4FF]/90 sm:text-base">
              Get trained in Digital Sales &amp; Customer Handling, practice on real leads, and unlock new opportunities with Skill Up.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link to="/courses" className="inline-flex items-center gap-2 rounded-full border border-[#FFAA8C]/80 bg-gradient-to-r from-[#FF665D] via-[#FF806D] to-[#FF9A75] px-6 py-3 text-sm font-black text-[#10234B] shadow-[0_8px_24px_rgba(255,87,83,.34)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(255,87,83,.5)]">
                Start Training <ArrowRight size={17} />
              </Link>
              <Link to="/about" className="inline-flex items-center gap-2 rounded-full border border-white/75 bg-[#07152F]/45 px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:border-[#FF9A88] hover:bg-white hover:text-[#10234B]">
                Know More <Play size={15} />
              </Link>
            </div>
          </div>

          <div className="pointer-events-none absolute right-[1%] top-[3%] hidden h-[230px] w-[230px] lg:block">
            <svg viewBox="0 0 280 260" className="h-full w-full opacity-45 drop-shadow-[0_0_18px_rgba(255,104,88,.45)]">
              <path d="M130 224 C174 188 208 136 254 62" fill="none" stroke="#FF6A58" strokeLinecap="round" strokeWidth="12" />
              <path d="M212 58 L257 52 L260 97" fill="none" stroke="#FF6A58" strokeLinecap="round" strokeLinejoin="round" strokeWidth="12" />
              <rect x="154" y="164" width="16" height="59" rx="7" fill="#8DB9F0" opacity=".8" />
              <rect x="178" y="143" width="16" height="80" rx="7" fill="#F5B69E" opacity=".88" />
              <rect x="202" y="119" width="16" height="104" rx="7" fill="#FF8A70" opacity=".9" />
              <rect x="226" y="94" width="16" height="129" rx="7" fill="#FF665D" opacity=".94" />
            </svg>
          </div>
          <div className="absolute bottom-16 right-[7%] hidden rounded-2xl border border-white/20 bg-[#081936]/75 px-5 py-3 text-right text-lg font-semibold italic leading-tight text-white shadow-xl backdrop-blur-md lg:block">
            Your Growth<br />Our Mission
            <span className="ml-auto mt-2 block h-1 w-20 rounded-full bg-gradient-to-r from-[#FF665D] to-[#FFC09B]" />
          </div>
        </div>
        <WaveDivider />
      </section>

      <section className="relative px-4 py-7 sm:px-6 sm:py-9 lg:px-10 lg:py-8">
        <div aria-hidden="true" className="pointer-events-none absolute left-[14%] top-1/2 -z-10 h-48 w-72 -translate-y-1/2 rounded-full bg-[#4385E8]/15 blur-[75px]" />
        <div className="relative mx-auto grid max-w-[1200px] overflow-hidden rounded-[30px] border border-[#F08096]/70 bg-gradient-to-br from-[#10244A] via-[#0B1C3A] to-[#122D58] shadow-[0_18px_55px_rgba(0,0,0,.4),0_0_25px_rgba(255,108,129,.15)] md:grid-cols-[.95fr_1.2fr]">
          <div className="relative m-3 min-h-[220px] overflow-hidden rounded-[22px] border-[3px] border-[#FF8A78]/85 bg-[#07152F] shadow-[0_0_25px_rgba(255,102,93,.25)] sm:m-4 md:min-h-[225px]">
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src="/skillup-video.mp4"
              poster={BG}
              controls
              playsInline
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[18px] ring-1 ring-inset ring-white/20" />
          </div>
          <div className="grid items-center gap-5 px-5 pb-6 pt-2 sm:px-7 sm:pb-7 md:grid-cols-[1fr_auto] md:py-7">
            <div>
              <span className="inline-flex rounded-full border border-white/50 bg-gradient-to-r from-[#F5F0FF] to-[#DDE9FF] px-4 py-1 text-xs font-black text-[#10234B] shadow-sm">
                About Skill Up
              </span>
              <h2 className="mt-3 text-2xl font-black leading-[1.05] md:text-3xl">
                Train Today,<br /><span className="bg-gradient-to-r from-[#FF8A78] to-[#FFC09B] bg-clip-text text-transparent">Lead Tomorrow</span>
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-5 text-white/80">
                Skill Up is an online training platform that teaches Digital Sales and Customer Handling skills to students and freshers. Learn through easy modules, get hands-on practice, and earn rewards for your hard work.
              </p>
              <Link to="/about" className="mt-3 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF665D] to-[#FF9A78] px-5 py-2.5 text-sm font-black text-[#10234B] shadow-[0_6px_18px_rgba(255,102,93,.28)] transition hover:-translate-y-0.5">
                Learn More <ArrowRight size={16} />
              </Link>
            </div>
            <div className="grid gap-3 border-t border-white/20 pt-4 md:ml-1 md:border-l md:border-t-0 md:pl-5 md:pt-0">
              {highlights.map(({ title, detail, icon: Icon }) => (
                <div key={title} className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#FF8A78] bg-[#FF665D]/10 text-[#FFAA8C] shadow-[0_0_16px_rgba(255,102,93,.15)]">
                    <Icon size={20} />
                  </span>
                  <p className="text-xs font-bold leading-4 text-white sm:text-sm">
                    {title}<br /><span className="font-medium text-white/70">{detail}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -right-24 -z-0 h-52 w-72 rounded-full bg-[#FF6380]/10 blur-[65px]" />
        </div>
      </section>

      <section className="relative overflow-hidden px-5 pb-14 pt-10 sm:px-8 sm:pb-16 sm:pt-12 lg:px-10 lg:pb-14 lg:pt-9">
        <div aria-hidden="true" className="pointer-events-none absolute -left-20 top-1/3 h-56 w-56 rounded-full bg-[#377EDB]/15 blur-[80px]" />
        <div className="relative mx-auto max-w-[1200px]">
          <SectionHeading title="What You’ll Learn" subtitle="Essential Skills for a Successful Career" />
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {learning.map(({ title, icon: Icon }) => (
              <article key={title} className="group relative flex min-h-[112px] flex-col items-center justify-center overflow-hidden rounded-[20px] border border-white/65 bg-gradient-to-br from-[#F7F5FF] via-[#EDEBFC] to-[#DCE9FF] p-4 text-center text-[#10234B] shadow-[0_10px_28px_rgba(1,8,28,.26),inset_0_1px_0_rgba(255,255,255,.9)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(12,31,76,.32),0_0_20px_rgba(255,111,133,.18)]">
                <span className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#FF7B75] to-transparent opacity-80" />
                <Icon size={31} strokeWidth={2.2} className="mb-2 text-[#FF665D] transition group-hover:scale-110" />
                <span className="text-sm font-black leading-tight sm:text-base">{title}</span>
              </article>
            ))}
          </div>
        </div>
        <WaveDivider />
      </section>

      <section className="relative overflow-hidden bg-gradient-to-b from-[#0B1B39] via-[#081832] to-[#06132D] px-5 pb-14 pt-11 sm:px-8 sm:pb-16 sm:pt-12 lg:px-10 lg:pb-14 lg:pt-9">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-10 h-px bg-gradient-to-r from-transparent via-[#8DB9F0]/35 to-transparent" />
        <div className="relative mx-auto max-w-[1200px]">
          <SectionHeading title="How It Works" subtitle="Simple Steps to a Successful Career" accent />
          <div className="grid gap-7 sm:grid-cols-4 sm:gap-2">
            {steps.map(({ title, desc, icon: Icon }, index) => (
              <div key={title} className="relative flex flex-col items-center text-center">
                <div className="relative flex h-[68px] w-[68px] items-center justify-center rounded-full border-2 border-[#FF756B] bg-gradient-to-br from-[#162C55] to-[#081832] text-white shadow-[0_0_0_7px_rgba(255,104,109,.07),0_0_25px_rgba(255,102,93,.25)]">
                  <Icon size={28} strokeWidth={1.8} />
                  <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full border border-[#FFAA8C] bg-gradient-to-br from-[#FF665D] to-[#FF9A78] text-[11px] font-black text-[#10234B]">{index + 1}</span>
                </div>
                <h3 className="mt-3 text-sm font-black text-white sm:text-base">{title}</h3>
                <p className="mt-1 max-w-48 text-xs leading-5 text-[#DCE4F4]/80 sm:text-sm">{desc}</p>
                {index < steps.length - 1 && (
                  <svg aria-hidden="true" viewBox="0 0 100 24" className="absolute -right-[46px] top-5 hidden h-6 w-24 text-[#8DB9F0] sm:block">
                    <path d="M2 12h88m-9-8 9 8-9 8" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                  </svg>
                )}
              </div>
            ))}
          </div>
        </div>
        <WaveDivider />
      </section>

      <section className="relative overflow-hidden px-5 pb-14 pt-10 sm:px-8 sm:pb-16 sm:pt-12 lg:px-10 lg:pb-14 lg:pt-9">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-1/4 h-64 w-64 rounded-full bg-[#FF637D]/10 blur-[85px]" />
        <div className="relative mx-auto max-w-[1200px]">
          <SectionHeading
            title={<><span className="text-white">Our </span><span className="bg-gradient-to-r from-[#FF8A78] to-[#FF665D] bg-clip-text text-transparent">Courses</span></>}
            subtitle="Choose the Right Course for Your Career Goals"
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {courses.map((course) => (
              <article key={course.title} className="group flex min-h-[130px] overflow-hidden rounded-[19px] border border-white/70 bg-gradient-to-br from-[#F7F5FF] via-[#EEEAFB] to-[#DCE8FF] text-[#10234B] shadow-[0_10px_28px_rgba(0,0,0,.28),inset_0_1px_0_rgba(255,255,255,.9)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_32px_rgba(0,0,0,.32),0_0_20px_rgba(255,102,93,.2)]">
                <img src={course.image} alt="" className="w-[36%] shrink-0 object-cover object-[70%_center] transition duration-500 group-hover:scale-[1.04]" />
                <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-3.5">
                  <h3 className="text-xs font-black leading-[1.2] sm:text-sm">{course.title}</h3>
                  <p className="mt-1.5 text-[11px] leading-4 text-[#263B68] sm:text-xs">{course.desc}</p>
                  <Link to="/courses" className="mt-auto inline-flex items-center gap-1 pt-2 text-[11px] font-black text-[#D94E47] transition hover:text-[#10234B] sm:text-xs">
                    Explore Courses <ArrowRight size={13} className="transition group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
        <WaveDivider />
      </section>

      <section id="testimonials" className="relative overflow-hidden px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-9">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_17%_48%,rgba(65,118,211,.13),transparent_34%),radial-gradient(ellipse_at_88%_50%,rgba(246,90,116,.1),transparent_30%)]" />
        <div className="relative mx-auto grid max-w-[1200px] gap-5 md:grid-cols-[1.2fr_1fr] md:gap-6">
          <div className="rounded-[26px] border border-[#8DB9F0]/25 bg-gradient-to-br from-[#0C1E3D]/85 to-[#08162F]/90 p-4 shadow-[0_14px_42px_rgba(0,0,0,.28)] sm:p-5">
            <SectionHeading title="Our Testimonials" subtitle="What Our Students Say" />
            <div className="grid gap-3 sm:grid-cols-3">
              {testimonials.map(([name, quote]) => (
                <article key={name} className="relative flex flex-col items-center rounded-[19px] border border-white/60 bg-gradient-to-br from-[#F8F6FF] to-[#E6EAFE] p-4 text-center text-[#10234B] shadow-[0_8px_22px_rgba(0,0,0,.2)]">
                  <span className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#FF786D] to-transparent" />
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#19335F] to-[#0B1B39] text-lg font-black text-white shadow-md">{name[0]}</div>
                  <p className="mt-3 flex-1 text-xs leading-5 sm:text-[13px]">“{quote}”</p>
                  <h3 className="mt-3 text-xs font-black sm:text-sm">{name}</h3>
                  <p aria-label="5 out of 5 stars" className="mt-1 tracking-[2px] text-amber-500">★★★★★</p>
                </article>
              ))}
            </div>
          </div>

          <div id="faqs" className="rounded-[26px] border border-[#8DB9F0]/30 bg-gradient-to-br from-[#0D2042] to-[#091832] p-5 shadow-[0_14px_42px_rgba(0,0,0,.3)] sm:p-6">
            <h2 className="text-2xl font-black leading-tight text-white sm:text-3xl">Frequently Asked Questions</h2>
            <p className="mb-4 mt-1 text-sm text-[#DCE4F4]/70">Find answers to common questions</p>
            {faqs.map(([question, answer]) => (
              <details key={question} className="group mb-2.5 overflow-hidden rounded-[14px] border border-white/75 bg-gradient-to-r from-[#F8F6FF] to-[#E7ECFF] text-[#10234B] shadow-[0_4px_12px_rgba(0,0,0,.13)] last:mb-0">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-xs font-black sm:text-sm [&::-webkit-details-marker]:hidden">
                  {question}
                  <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#10234B] text-base leading-none text-white transition group-open:rotate-45 group-open:bg-[#FF665D]">+</span>
                </summary>
                <p className="px-4 pb-4 text-xs leading-5 text-[#263B68] sm:text-sm">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
