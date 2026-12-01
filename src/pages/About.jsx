import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Eye, GraduationCap, Briefcase, Trophy, Users, Target } from "lucide-react";

const ABOUT_VIDEO_STORAGE_KEY = "sa_about_video_url";
const DEFAULT_ABOUT_VIDEO = "/skillup-video.mp4";
const HERO_BACKGROUND = "/skillup-hero-office-background.jpg";
const HERO_IMAGE = "/file_00000000a80881fdbbb6d257c14b026b.png";

const pillars = [
  { title: "Job-Oriented Training", icon: GraduationCap },
  { title: "Expert Trainers", icon: Users },
  { title: "Placement Assistance", icon: Briefcase },
  { title: "Career Growth", icon: Trophy },
];

export default function About() {
  const [videoUrl, setVideoUrl] = useState(DEFAULT_ABOUT_VIDEO);

  useEffect(() => {
    try {
      const savedUrl = localStorage.getItem(ABOUT_VIDEO_STORAGE_KEY);
      if (savedUrl?.trim()) setVideoUrl(savedUrl.trim());
    } catch {
      setVideoUrl(DEFAULT_ABOUT_VIDEO);
    }
  }, []);

  return <main className="site-page overflow-hidden bg-[#07152F] text-[#F4F1EA]">
    <section className="relative isolate min-h-[300px] overflow-hidden sm:min-h-[320px]">
      <img src={HERO_BACKGROUND} alt="" className="absolute inset-y-0 right-0 -z-20 h-full w-full object-cover object-[68%_top] md:w-[60%] md:object-[68%_center]"/>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#06132D]/85 via-[#06132D]/75 to-[#06132D]/55 md:bg-gradient-to-r md:from-[#06132D] md:via-[#06132D]/80 md:to-[#06132D]/5"/>
      <div className="mx-auto flex min-h-[300px] max-w-[1380px] items-center px-5 py-12 sm:min-h-[320px] md:px-10">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-black tracking-tight sm:text-6xl md:text-7xl">About <span className="text-[#FF665D]">Us</span></h1>
          <p className="mt-3 text-lg font-bold italic text-white sm:text-xl">Empowering You with Skills & Opportunities</p>
          <span className="mt-4 block h-1 w-24 rounded-full bg-gradient-to-r from-[#FF665D] to-[#8DB9F0]"/>
        </div>
      </div>
    </section>

    <section className="px-5 py-10 md:px-10 md:py-14">
      <div className="mx-auto grid max-w-[1380px] items-center gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <span className="inline-flex rounded-full bg-gradient-to-r from-[#FF665D] to-[#FF9478] px-5 py-2 text-sm font-black text-[#10234B]">Who We Are?</span>
          <h2 className="text-3xl font-black leading-tight sm:text-4xl">Skill Up – Your <span className="text-[#FF665D]">Career Growth</span> Partner</h2>
          <p className="text-sm leading-7 text-white/85 sm:text-base">At Skill Up, we believe that every individual has the potential to build a successful career. Our mission is to bridge the gap between learning and employment by providing industry-relevant training, practical exposure and job opportunities.</p>
          <p className="text-sm leading-7 text-white/85 sm:text-base">We are a training and placement platform, dedicated to transforming freshers and professionals into job-ready talent for the growing BPO and corporate sector.</p>
          <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">{pillars.map(({title,icon:Icon})=><div key={title} className="flex min-h-24 flex-col items-center justify-center rounded-2xl bg-[#E9E8F8] p-3 text-center text-[#10234B] shadow-lg"><Icon size={27} className="text-[#F36A4F]"/><span className="mt-2 text-xs font-black leading-tight">{title}</span></div>)}</div>
        </div>
        <div className="overflow-hidden rounded-[30px] border-2 border-[#FF806D] p-1.5 shadow-[0_0_34px_rgba(255,102,93,.2)] lg:col-span-5">
          <img src={HERO_IMAGE} alt="Skill Up team supporting learners" className="h-[330px] w-full rounded-[24px] object-cover object-center sm:h-[390px]"/>
        </div>
      </div>
    </section>

    <section className="px-5 py-8 md:px-10 md:py-12">
        <div className="relative mx-auto h-[280px] max-w-[1380px] overflow-hidden rounded-[30px] border border-[#FF806D] bg-[#0B1B39] shadow-2xl sm:h-[360px] lg:h-[420px]">
          <video key={videoUrl} src={videoUrl} poster={HERO_BACKGROUND} controls playsInline className="h-full w-full object-cover"/>
          <div className="pointer-events-none absolute inset-y-0 left-0 flex w-full flex-col justify-center bg-gradient-to-r from-[#06132D]/90 via-[#06132D]/65 to-transparent px-6 sm:w-3/4 sm:px-10">
            <p className="text-2xl font-black sm:text-4xl">Skill Up</p>
            <h2 className="mt-2 text-3xl font-black leading-tight text-[#FF8A21] sm:text-5xl">Learn. Practice.<br/>Get Placed.</h2>
          </div>
        </div>
    </section>

    <section className="px-5 py-10 md:px-10 md:py-14">
      <div className="mx-auto max-w-[1380px]">
        <div className="mb-7 flex items-center justify-center gap-4"><span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#FF665D]"/><h2 className="rounded-full border border-[#8DB9F0]/40 px-6 py-3 text-2xl font-black sm:text-3xl">Our Vision & Mission</h2><span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#FF665D]"/></div>
        <div className="grid gap-4 md:grid-cols-2">
          <article className="flex items-center gap-5 rounded-3xl bg-[#E9E8F8] p-6 text-[#10234B] shadow-xl sm:p-8"><Eye size={54} className="shrink-0 text-[#F36A4F]"/><div><h3 className="text-xl font-black">Our Vision</h3><p className="mt-2 text-sm leading-6">To become India’s most trusted skill development and placement platform.</p></div></article>
          <article className="flex items-center gap-5 rounded-3xl bg-[#E9E8F8] p-6 text-[#10234B] shadow-xl sm:p-8"><Target size={54} className="shrink-0 text-[#F36A4F]"/><div><h3 className="text-xl font-black">Our Mission</h3><p className="mt-2 text-sm leading-6">To provide high-quality training, build professional skills and create employment opportunities for all.</p></div></article>
        </div>
      </div>
    </section>

    <section className="relative isolate overflow-hidden px-5 py-14 md:px-10">
      <img src={HERO_BACKGROUND} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover object-center"/>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#06132D]/95 via-[#06132D]/90 to-[#06132D]/75"/>
      <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-6 py-5">
        <div><h2 className="text-3xl font-black sm:text-4xl">Let’s Build Your Career Together!</h2><p className="mt-2 text-sm text-white/80 sm:text-base">Join Skill Up and take the first step towards a better future.</p></div>
        <Link to="/courses" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF665D] to-[#FF9679] px-6 py-3 font-black text-[#10234B] shadow-lg transition hover:-translate-y-1">Explore Training <ArrowRight size={17}/></Link>
      </div>
    </section>
  </main>;
}
