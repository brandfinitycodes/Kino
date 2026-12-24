import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowRight, ArrowUpRight, Coins, Package, Send, ShieldCheck, Star, Zap } from 'lucide-react';

const ForCreators = () => {
  const { user } = useAuth();
  const [showcaseTab, setShowcaseTab] = useState('Portfolio');

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917] font-sans selection:bg-orange-100 selection:text-[#EA580C]">
      <style>{`
        @keyframes heroModelIn {
          0% {
            opacity: 0;
            transform: translateY(48px) scale(0.9);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes heroFadeUp {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .hero-model-in {
          animation: heroModelIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both;
        }
        .hero-fade-up {
          animation: heroFadeUp 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .hero-fade-up-delay {
          animation: heroFadeUp 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.18s both;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-model-in,
          .hero-fade-up,
          .hero-fade-up-delay {
            animation: none;
          }
        }
      `}</style>
      {/* 1. Editorial Hero (Full-Width Light Orange + Scaled Elements + #995ed9 Doodle) */}
      <header className="w-full px-3 sm:px-6 lg:px-10 pt-8 pb-16 sm:pt-12 sm:pb-24 overflow-x-clip">
        {/* Top Split Headline Row (Model head overlaps between left & right on desktop) */}
        <div className="hero-fade-up relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_240px_1fr] lg:grid-cols-[1fr_280px_1fr] items-start gap-2 md:gap-4 mb-2 sm:mb-3 px-2 pt-2">
          {/* Tapered #995ed9 ribbon swoosh behind headline & model */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 120"
            className="hidden md:block pointer-events-none absolute left-1/2 top-[68%] -translate-x-1/2 -translate-y-1/2 w-[78%] h-24 -z-10 opacity-45"
            fill="none"
          >
            <path
              d="M90 54 L 770 36 C 835 34, 840 62, 775 66 L 470 80 L 820 86 C 832 87, 832 95, 818 96 L 395 96 C 370 96, 372 74, 405 71 L 675 56 Z"
              fill="#995ed9"
            />
          </svg>

          {/* Left: "Creators" top-aligned with "TALENT", hugging left of model */}
          <div className="flex items-start justify-center md:justify-end gap-2.5 sm:gap-3.5">
            <span className="font-sans italic font-extrabold text-2xl sm:text-3xl lg:text-[2.25rem] xl:text-[2.6rem] text-[#22201E] tracking-tight lg:-mt-8">
              Creators
            </span>
            <span className="font-display font-extrabold uppercase text-5xl sm:text-6xl lg:text-[5rem] xl:text-[5.75rem] tracking-[-0.03em] text-[#1C1917] leading-[0.9] lg:-mt-6">
              TALENT
            </span>
          </div>

          {/* Center spacer for model head */}
          <div className="hidden md:block" />

          {/* Right: "Attracts" vertically centered with "BRAND", stepped down slightly */}
          <div className="flex items-center justify-center md:justify-start gap-2.5 sm:gap-3.5 md:mt-5 lg:mt-6">
            <span className="font-sans italic font-extrabold text-xl sm:text-2xl lg:text-[2rem] xl:text-[2.3rem] text-[#22201E] tracking-tight lg:mt-8 ">
              Attracts
            </span>
            <span className="font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-[4.5rem] xl:text-[5.15rem] tracking-[-0.03em] text-[#1C1917] leading-[0.9]">
              BRAND
            </span>
          </div>
        </div>

        {/* Full-Width Light-Orange Rounded Hero Container */}
        <div className="relative z-20 w-full rounded-[2rem] sm:rounded-[3rem] lg:rounded-[3.5rem] bg-gradient-to-br from-[#FFC48C] via-[#FFB170] to-[#FF9D54] px-5 sm:px-12 lg:px-16 xl:px-24 pt-8 pb-8 sm:pt-14 sm:pb-10 lg:pb-6 shadow-xl shadow-orange-500/10 overflow-hidden lg:overflow-visible">
          {/* Hidden #995ed9 Wavy Doodle Behind Centered Model */}

          {/* 3-Column Hero Content Grid */}
          <div className="relative z-20 max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-8 xl:gap-12">
            {/* Left Side: Copy + Pill CTA + Creator Trust Pill */}
            <div className="hero-fade-up lg:col-span-4 flex flex-col space-y-0 lg:space-y-10 pb-0 lg:pb-4">
              <div>
                <img
                  src="/growfox.png"
                  alt="GrowFox Logo"
                  decoding="async"
                  className="h-11 sm:h-10 w-auto object-contain mb-2"
                />

                <h1 className="font-display text-3xl sm:text-5xl xl:text-[3.25rem] font-extrabold tracking-[-0.03em] text-white leading-[1.06] drop-shadow-sm mb-4">
                  Profile That Showcase It.
                </h1>
                <p className="text-white/90 text-base sm:text-lg leading-relaxed font-medium max-w-md mb-6 lg:mb-7">
                  See exact campaign funds upfront, handle physical UGC shipping stress-free, and get paid safely.
                </p>

                {/* Desktop CTA */}
                <Link
                  to="/register"
                  className="hidden lg:inline-flex items-center gap-4 pl-6 pr-2.5 py-2.5 rounded-full bg-white text-[#1C1917] hover:bg-[#1C1917] hover:text-white text-sm font-black uppercase tracking-wider transition-all shadow-md"
                >
                  <span>Join as Creator</span>
                  <span className="w-10 h-10 rounded-full bg-[#EA580C] text-white flex items-center justify-center">
                    <ArrowRight size={17} />
                  </span>
                </Link>

                {/* Mobile Split: CTA + Trust Pill + 3 Icons Top-Aligned on Left | Model Close to Left Elements */}
                <div className="lg:hidden grid grid-cols-[minmax(0,auto)_minmax(0,1fr)] items-start gap-1">
                  <div className="flex flex-col items-start gap-4 pb-5 min-w-0">
                    <Link
                      to="/register"
                      className="inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full bg-white text-[#1C1917] hover:bg-[#1C1917] hover:text-white text-[11px] font-black uppercase tracking-wider transition-all shadow-md"
                    >
                      <span>Join as Creator</span>
                      <span className="w-8 h-8 rounded-full bg-[#EA580C] text-white flex items-center justify-center">
                        <ArrowRight size={14} />
                      </span>
                    </Link>

                    {/* Social Proof Pill */}
                    <div className="inline-flex flex-col gap-2 px-3.5 py-2.5 rounded-2xl bg-white/25 border border-white/35 w-fit">
                      <div className="flex items-center -space-x-2">
                        <img src="/creator_avatar_1775540021005.webp" alt="GrowFox creator" width={28} height={28} decoding="async" className="w-7 h-7 rounded-full object-cover border-2 border-white" />
                        <img src="/brand_avatar_1775539904640.webp" alt="GrowFox creator" width={28} height={28} decoding="async" className="w-7 h-7 rounded-full object-cover border-2 border-white" />
                        <img src="/creator-avatar.webp" alt="GrowFox creator" width={28} height={28} decoding="async" className="w-7 h-7 rounded-full object-cover border-2 border-white bg-white" />
                        <img src="/brand-avatar.webp" alt="GrowFox creator" width={28} height={28} decoding="async" className="w-7 h-7 rounded-full object-cover border-2 border-white bg-white" />
                      </div>
                      <div className="flex items-center gap-1.5 text-white">
                        <Star size={12} className="fill-white text-white shrink-0" />
                        <span className="text-[10px] font-bold tracking-tight text-white leading-tight">
                          Built for Micro &amp; Mid Creators
                        </span>
                      </div>
                    </div>

                    {/* 3 Mini Feature Icons */}
                    <div className="flex items-center gap-3.5 text-center text-white pt-1">
                      <div className="flex flex-col items-center gap-1">
                        <span className="w-9 h-9 rounded-full bg-white/25 flex items-center justify-center text-white">
                          <Coins size={16} />
                        </span>
                        <span className="text-[10px] font-bold leading-tight">
                          Open<br />Funds
                        </span>
                      </div>
                      <div className="flex flex-col items-center gap-1">
                        <span className="w-9 h-9 rounded-full bg-white/25 flex items-center justify-center text-white">
                          <Package size={16} />
                        </span>
                        <span className="text-[10px] font-bold leading-tight">
                          Physical<br />UGC
                        </span>
                      </div>
                      <div className="flex flex-col items-center gap-1">
                        <span className="w-9 h-9 rounded-full bg-white/25 flex items-center justify-center text-white">
                          <ShieldCheck size={16} />
                        </span>
                        <span className="text-[10px] font-bold leading-tight">
                          10-Day<br />lock
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Larger Mobile Model Placed Close to Left Elements */}
                  <img
                    src="/heroM.webp"
                    alt="Indian content creator on GrowFox"
                    width={587}
                    height={1402}
                    fetchPriority="high"
                    decoding="async"
                    className="hero-model-in max-w-[130px] sm:max-w-[215px]  -ml-2 sm:-ml-1 relative z-10 -mb-1 object-contain object-bottom select-none drop-shadow-[0_14px_22px_rgba(28,25,23,0.18)] pointer-events-none"
                  />
                </div>
              </div>

              {/* Desktop Bottom-left Social Proof Pill */}
              <div className="hidden lg:inline-flex flex-col gap-3 px-5 py-4 rounded-2xl bg-white/25 border border-white/35 w-fit">
                <div className="flex items-center -space-x-2.5">
                  <img src="/creator_avatar_1775540021005.webp" alt="GrowFox creator" width={40} height={40} decoding="async" className="w-10 h-10 rounded-full object-cover border-2 border-white" />
                  <img src="/brand_avatar_1775539904640.webp" alt="GrowFox creator" width={40} height={40} decoding="async" className="w-10 h-10 rounded-full object-cover border-2 border-white" />
                  <img src="/creator-avatar.webp" alt="GrowFox creator" width={40} height={40} decoding="async" className="w-10 h-10 rounded-full object-cover border-2 border-white bg-white" />
                  <img src="/brand-avatar.webp" alt="GrowFox creator" width={40} height={40} decoding="async" className="w-10 h-10 rounded-full object-cover border-2 border-white bg-white" />
                </div>
                <div className="flex items-center gap-2 text-white">
                  <Star size={14} className="fill-white text-white" />
                  <span className="text-xs sm:text-sm font-bold tracking-tight text-white">
                    Built for Micro &amp; Mid Creators
                  </span>
                </div>
              </div>
            </div>

            {/* Center Spacer (Desktop model sits centered & overlaps upward into the headline on lg+) */}
            <div className="hidden lg:flex lg:col-span-5 relative z-30 justify-center items-end min-h-[540px] xl:min-h-[580px]">
              <img
                src="/heroM.webp"
                alt="Indian content creator on GrowFox"
                width={587}
                height={1402}
                fetchPriority="high"
                decoding="async"
                className="hero-model-in w-[470px] xl:w-[370px] max-w-none absolute bottom-[-56px] -top-50 left-1/2 -translate-x-1/2 object-contain object-bottom select-none drop-shadow-[0_18px_28px_rgba(28,25,23,0.18)] pointer-events-none"
              />
            </div>

            {/* Right Side: 3 Feature Icons + Featured Creator Profile Card */}
            <div className="hero-fade-up-delay lg:col-span-3 flex flex-col items-center lg:items-end justify-between gap-6 lg:gap-7 pb-2 lg:pb-10">
              {/* Desktop 3 Mini Feature Icons */}
              <div className="hidden lg:flex items-center gap-6 sm:gap-8 text-center text-white">
                <div className="flex flex-col items-center gap-2">
                  <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/25 flex items-center justify-center text-white">
                    <Coins size={20} />
                  </span>
                  <span className="text-xs sm:text-[13px] font-bold leading-tight">
                    Open<br />Funds
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/25 flex items-center justify-center text-white">
                    <Package size={20} />
                  </span>
                  <span className="text-xs sm:text-[13px] font-bold leading-tight">
                    Physical<br />UGC
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/25 flex items-center justify-center text-white">
                    <ShieldCheck size={20} />
                  </span>
                  <span className="text-xs sm:text-[13px] font-bold leading-tight">
                    10-Day<br />Locked
                  </span>
                </div>
              </div>

              {/* Featured Creator Profile Card */}
              <div className="w-full max-w-[270px] sm:max-w-[290px] relative z-20 lg:-translate-y-7 xl:-translate-y-9">
                <div className="rounded-3xl bg-white p-4 sm:p-5 shadow-lg shadow-orange-900/10 text-center">
                  <div className="rounded-2xl bg-violet-200 mb-3.5">
                    <img
                      src="/progenz.webp"
                      alt="Verified Creator Profile preview"
                      width={560}
                      height={774}
                      fetchPriority="high"
                      decoding="async"
                      className=" h-auto max-h-70 object-contain mx-auto block"
                    />
                  </div>
                  <p className="font-moderustic font-extrabold text-base text-[#1C1917]">
                    Ananya Sharma · 24K
                  </p>
                  <p className="text-xs text-stone-500 mt-1 mb-4">
                    UGC &amp; Lifestyle · KYC Verified
                  </p>
                  <Link
                    to={user ? '/creators' : '/register'}
                    className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-black uppercase tracking-wider transition-colors"
                  >
                    Explore Profiles <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 1B. Editorial Comparison Band (Old Collaboration Struggle vs. Starting with GrowFox) */}
      <section className="bg-[#F5F4F0] py-20 sm:py-28 px-4 sm:px-8 border-t border-stone-200/70">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mb-12 sm:mb-16">
            <p className="text-[11px] font-black uppercase tracking-[0.25em] text-[#EA580C] mb-3">
              Focus On Creating
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.03em] text-[#1C1917] leading-[1.06]">
              Your Profile Lets You{' '}
              <span className="font-sans italic font-extrabold text-[#EA580C]">
                Create |
              </span>
              Not Chase Deals.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
            {/* Left: Creator Collaboration Problems */}
            <div className="border-t-2 border-stone-300 pt-6">
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-stone-500 mb-6">
                Without GrowFox · The Old Grind
              </p>
              <div className="divide-y divide-stone-200 border-b border-stone-200">
                {[
                  {
                    title: 'Hunting for Brands',
                    desc: 'Spending hours searching for brands open to micro and mid-range creators.'
                  },
                  {
                    title: 'Unanswered Cold DMs',
                    desc: 'Pitching dozens of brand inboxes every week only to be left on seen.'
                  },
                  {
                    title: 'Endless Waiting',
                    desc: 'Weeks of follow-ups with no clear timeline on approvals or deliverables.'
                  },
                  {
                    title: 'Awkward Pricing Talks',
                    desc: 'Guessing budgets and defending your worth in messy rate negotiations.'
                  }
                ].map((item) => (
                  <div key={item.title} className="py-5 flex items-start gap-4">
                    <span className="mt-1 w-5 h-5 rounded-full bg-stone-200 text-stone-500 flex items-center justify-center text-xs font-black shrink-0">
                      ×
                    </span>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-extrabold text-[#1C1917]">
                        {item.title}
                      </h3>
                      <p className="text-stone-600 text-sm leading-relaxed mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Starting with GrowFox */}
            <div className="rounded-3xl bg-white border border-orange-200/90 p-7 sm:p-9 shadow-lg shadow-orange-500/5">
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#EA580C] mb-6">
                With GrowFox · Built to Create
              </p>
              <div className="divide-y divide-stone-100 border-b border-stone-100 mb-7">
                {[
                  {
                    title: 'Brands Discover You',
                    desc: 'One KYC-verified profile showcases your niche, reach, and UGC reels to active brands.'
                  },
                  {
                    title: 'Zero Cold DMs',
                    desc: 'Apply straight to live campaign briefs or accept direct collaboration invites.'
                  },
                  {
                    title: 'Clear Deal Timelines',
                    desc: 'locks upfront and every milestone from shipping to approval stays on track.'
                  },
                  {
                    title: 'Transparent Campaign Fund',
                    desc: 'See exact payouts upfront before you apply no awkward pricing guesswork.'
                  }
                ].map((item) => (
                  <div key={item.title} className="py-4 sm:py-5 flex items-start gap-4">
                    <span className="mt-1 w-5 h-5 rounded-full bg-orange-100 text-[#EA580C] flex items-center justify-center text-xs font-black shrink-0">
                      ✓
                    </span>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-extrabold text-[#1C1917]">
                        {item.title}
                      </h3>
                      <p className="text-stone-600 text-sm leading-relaxed mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-black uppercase tracking-wider transition-colors shadow-md shadow-orange-500/15"
              >
                Start With Your Profile <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 1C. Creator Showcase Section (Real Profile Header + Tabbed Portfolio UI) */}
      <section className="relative overflow-hidden bg-[#FAF9F6] py-20 sm:py-28 px-4 sm:px-8 border-t border-stone-200/80">
        <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Side: Short & Impactful Copy */}
          <div className="lg:col-span-5 relative z-10">
            <p className="text-[11px] font-black uppercase tracking-[0.25em] text-[#EA580C] mb-4">
              Automated Talent Showcase
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.03em] text-[#1C1917] leading-[1.06] mb-6">
              You Just Create.
              <br />
              We Handle The
              <br />
              <span className="font-sans italic font-extrabold text-[#EA580C]">
                Showcase.
              </span>
            </h2>
            <p className="text-stone-600 text-base leading-relaxed font-medium max-w-md mb-7">
              No separate portfolio website or messy media kit PDFs. Upload your best clips once GrowFox packages your verified reach, completed deals, and UGC reels into a clean, brand-ready pitch page.
            </p>
            <Link
              to={user ? '/creators' : '/register'}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#EA580C] hover:text-[#C2410C] border-b border-[#EA580C]/50 hover:border-[#C2410C] pb-1 transition-colors"
            >
              See How Profiles Look <ArrowUpRight size={14} />
            </Link>
          </div>

          {/* Right Side: Real GrowFox Profile UI Mockup (Swapped Images) */}
          <div className="lg:col-span-7 relative">
            {/* Subtle Background Accents Matching Section 1B */}
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute -top-6 -right-4 w-20 h-20 rounded-2xl bg-[#995ed9]/20 rotate-[14deg]"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute -bottom-6 -left-5 w-16 h-16 rounded-2xl bg-[#FF8A00]/25 -rotate-[12deg]"
            />

            <div className="relative space-y-4">
              {/* Top Profile Header Card (from Reference Image 2) */}
              <div className="rounded-3xl bg-white border border-stone-200/90 p-4 sm:p-5 shadow-lg shadow-stone-900/5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-orange-100 border-2 border-orange-100 shrink-0">
                      <img
                        src="/mockup_first.jpg"
                        alt="Riya Kapoor profile avatar"
                        loading="lazy"
                        decoding="async"
                        className="w-20 h-30 object-cover object-top"
                      />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#1C1917]">
                          Riya Kapoor
                        </h3>
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FF6B00] text-white text-[10px] font-black uppercase tracking-wider">
                          PRO <Zap size={10} className="fill-white" />
                        </span>
                      </div>
                      <p className="text-xs text-stone-500 font-medium">
                        skincare, lifestyle, ugc, reels · based in Mumbai
                      </p>
                      <div className="mt-2.5 flex items-center gap-2">
                        <span className="inline-flex items-center px-3.5 py-1 rounded-lg bg-[#EA580C] text-white text-[11px] font-bold">
                          Hire Me
                        </span>
                        <span className="w-6 h-6 rounded-md bg-[#FF6B00] text-white flex items-center justify-center" aria-label="Instagram">
                          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.2">
                            <rect x="3" y="3" width="18" height="18" rx="5" />
                            <circle cx="12" cy="12" r="4" />
                            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                          </svg>
                        </span>
                        <span className="w-6 h-6 rounded-md bg-[#FF8A00] text-white flex items-center justify-center" aria-label="YouTube">
                          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                            <path d="M21.6 7.2a2.9 2.9 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.9 2.9 0 0 0-2 2C2 9 2 12 2 12s0 3 .4 4.8a2.9 2.9 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.9 2.9 0 0 0 2-2C22 15 22 12 22 12s0-3-.4-4.8ZM10 15.2V8.8L15.5 12 10 15.2Z" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Stats Row */}
                  <div className="flex items-center gap-5 sm:gap-6 pt-2 sm:pt-0 border-t sm:border-t-0 border-stone-100">
                    <div>
                      <p className="text-[10px] font-semibold text-stone-400 uppercase tracking-wider">
                        Followers
                      </p>
                      <p className="font-display font-extrabold text-base sm:text-lg text-[#1C1917]">
                        32.4K
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold text-stone-400 uppercase tracking-wider">
                        Engagement
                      </p>
                      <p className="font-display font-extrabold text-base sm:text-lg text-[#1C1917]">
                        4.8%
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold text-stone-400 uppercase tracking-wider">
                        Deals Done
                      </p>
                      <div className="flex items-center gap-1.5">
                        <span className="font-display font-extrabold text-base sm:text-lg text-[#1C1917]">
                          6
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                          Verified
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Tabbed Showcase Card (from Reference Image 1) */}
              <div className="rounded-3xl bg-white border border-stone-200/90 p-4 sm:p-6 shadow-lg shadow-stone-900/5">
                {/* Profile Tabs */}
                <div className="flex items-center gap-6 border-b border-stone-200 mb-5">
                  {['Background', 'Verified Work', 'Portfolio'].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setShowcaseTab(tab)}
                      className={`pb-2.5 text-xs sm:text-sm font-bold transition-colors border-b-2 -mb-px flex items-center gap-1.5 ${showcaseTab === tab
                        ? 'border-[#EA580C] text-[#EA580C]'
                        : 'border-transparent text-stone-400 hover:text-stone-700'
                        }`}
                    >
                      <span>{tab}</span>
                      {tab === 'Verified Work' && (
                        <span className="px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-extrabold">
                          6
                        </span>
                      )}
                    </button>
                  ))}
                </div>

                {showcaseTab === 'Portfolio' && (
                  <div>
                    <p className="text-xs font-extrabold text-[#1C1917] mb-3">
                      Portfolio
                    </p>
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                      {[
                        { src: '/portfolio-skincare.webp', title: 'Skincare Hook Reel', pos: 'object-[50%_36%]' },
                        { src: '/portfolio-unboxing.webp', title: 'UGC Product Unboxing', pos: 'object-center' },
                        { src: '/portfolio-studio.webp', title: 'Brand Studio Cut', pos: 'object-[50%_30%]' },
                        { src: '/portfolio-lifestyle.webp', title: 'Lifestyle Story Ad', pos: 'object-[50%_42%]' }
                      ].map((work) => (
                        <div
                          key={work.title}
                          className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-stone-100 group"
                        >
                          <img
                            src={work.src}
                            alt={work.title}
                            loading="lazy"
                            decoding="async"
                            className={`w-full h-full object-cover ${work.pos} group-hover:scale-105 transition-transform duration-300`}
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-3 py-2.5">
                            <p className="text-white text-xs font-bold">
                              {work.title}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {showcaseTab === 'Verified Work' && (
                  <div className="space-y-3 py-2">
                    {[
                      { brand: 'GlowBotanics India', type: 'Physical UGC Reel' },
                      { brand: 'UrbanSip Studio', type: 'Digital Campaign' },
                      { brand: 'VelvetCare Skin', type: 'Product Review Cut' }
                    ].map((deal) => (
                      <div
                        key={deal.brand}
                        className="flex items-center justify-between px-4 py-3 rounded-2xl bg-[#FAF9F6] border border-stone-200/80"
                      >
                        <div>
                          <p className="font-display font-bold text-sm text-[#1C1917]">
                            {deal.brand}
                          </p>
                          <p className="text-xs text-stone-500">{deal.type}</p>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                          {deal.coins} · Paid
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {showcaseTab === 'Background' && (
                  <div className="py-2 space-y-3">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-stone-400">
                      Creator Bio (Up to 250 Words)
                    </p>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      Mumbai-based micro UGC creator specializing in high-retention skincare hooks, natural daylight product demos, and crisp Hindi + English voiceovers for D2C brands.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {['Skincare UGC', 'Product Unboxing', 'Hindi + English', 'Aadhaar KYC Verified'].map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-orange-50 text-[#EA580C] text-xs font-bold"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1D. Deal Security Flow (Minimal Dark Spec Card + Numbered Step List) */}
      <section className="bg-[#11100F] text-white py-20 sm:py-28 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] max-w-xl mb-12 sm:mb-16">
            Work only after
            <br />
            your payout is{' '}
            <span className="text-[#FF8A00]">secured.</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left: Minimal Deal Guardrails Spec Card */}
            <div className="lg:col-span-5 rounded-3xl border border-white/15 bg-white/[0.02] p-6 sm:p-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-stone-400 mb-4">
                Deal Guardrails:
              </p>
              <div className="divide-y divide-white/10">
                {[
                  { label: 'Secured-Funds', value: 'Fund Locked First' },
                  { label: 'Preview', value: 'Watermarked Draft' },
                  { label: 'Safety Net', value: '10-Day Auto-Release' },
                  { label: 'Final File', value: 'Clean Master After Pay' },
                  { label: 'Shipping', value: 'External (0 Spent)' }
                ].map((row) => (
                  <div
                    key={row.label}
                    className="py-3.5 flex items-center justify-between gap-4 text-xs sm:text-sm"
                  >
                    <span className="text-stone-400 font-medium">{row.label}</span>
                    <span className="text-white font-bold text-right">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Clean Numbered Security Flow (01 -> 06) */}
            <div className="lg:col-span-7 divide-y divide-white/10 border-t border-b border-white/10">
              {[
                { num: '01', text: 'Brand locks campaign funds in secured-funds' },
                { num: '02', text: 'You start filming with funds secured' },
                { num: '03', text: 'Upload watermarked preview first' },
                { num: '04', text: 'Brand reviews & approves your cut' },
                { num: '05', text: 'Funds release to your wallet' },
                { num: '06', text: 'Send clean, unwatermarked real work', highlight: true }
              ].map((step) => (
                <div
                  key={step.num}
                  className="py-5 sm:py-6 flex items-baseline gap-6 sm:gap-8"
                >
                  <span
                    className={`text-xs font-bold tracking-wider tabular-nums ${step.highlight ? 'text-[#FF8A00]' : 'text-stone-500'
                      }`}
                  >
                    {step.num}
                  </span>
                  <p
                    className={`font-display text-xl sm:text-2xl font-bold tracking-tight ${step.highlight ? 'text-[#FF8A00]' : 'text-white'
                      }`}
                  >
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 1E. Built-In Deal Chat Mockup + Communication Benefits */}
      <section className="relative overflow-hidden bg-[#FAF9F6] py-20 sm:py-28 px-4 sm:px-8 border-t border-stone-200/80">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Built-In Deal Chat Mockup */}
          <div className="lg:col-span-6 relative">
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute -top-5 -left-5 w-20 h-20 rounded-2xl bg-[#FF8A00]/20 -rotate-[12deg]"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute -bottom-5 -right-5 w-20 h-20 rounded-2xl bg-[#995ed9]/20 rotate-[14deg]"
            />

            <div className="relative rounded-3xl bg-white border border-stone-200/90 shadow-xl shadow-stone-900/5 overflow-hidden">
              {/* Chat Header */}
              <div className="px-5 py-4 bg-[#11100F] text-white flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src="/brand_avatar_1775539904640.webp"
                    alt="Brand avatar"
                    width={36}
                    height={36}
                    loading="lazy"
                    decoding="async"
                    className="w-9 h-9 rounded-full object-cover border border-white/20"
                  />
                  <div>
                    <p className="font-display font-bold text-sm leading-tight">
                      GlowBotanics India
                    </p>
                    <p className="text-[11px] text-stone-400">
                      Deal Room · 4,500 in secured-funds
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-[10px] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Live Chat
                </span>
              </div>

              {/* Chat Messages */}
              <div className="p-5 space-y-3.5 bg-[#FAF9F6]/60 text-xs sm:text-[13px]">
                {/* Brand Message */}
                <div className="flex justify-start">
                  <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white border border-stone-200/80 px-4 py-2.5 text-[#1C1917] shadow-2xs">
                    <p className="leading-relaxed">
                      Hi Riya! Can we extend the delivery window by +2 days so our physical serum parcel reaches you comfortably?
                    </p>
                  </div>
                </div>

                {/* Creator Reply */}
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#EA580C] px-4 py-2.5 text-white shadow-2xs">
                    <p className="leading-relaxed">
                      Works for me! Let’s set 6 days after parcel delivery, and I’ll upload a watermarked 30s cut first.
                    </p>
                  </div>
                </div>

                {/* Timeline Update System Pill */}
                <div className="flex justify-center py-1">
                  <span className="px-3.5 py-1 rounded-full bg-orange-100/80 text-[#C2410C] text-[10px] font-extrabold uppercase tracking-wider">
                    Timeline Updated · 6 Days After Parcel Receipt
                  </span>
                </div>

                {/* Brand Review Message */}
                <div className="flex justify-start">
                  <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white border border-stone-200/80 px-4 py-2.5 text-[#1C1917] shadow-2xs">
                    <p className="leading-relaxed">
                      Reviewed your watermarked preview great hook! Just brighten the 0:08 close-up slightly and we’ll approve right away.
                    </p>
                  </div>
                </div>

                {/* Creator Reply */}
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#EA580C] px-4 py-2.5 text-white shadow-2xs">
                    <p className="leading-relaxed">
                      Updated &amp; re-uploaded watermarked preview. Ready for final approval!
                    </p>
                  </div>
                </div>
              </div>

              {/* Chat Input Bar */}
              <div className="px-4 py-3 bg-white border-t border-stone-200/80 flex items-center justify-between gap-3">
                <span className="text-xs text-stone-400 font-medium truncate">
                  Negotiate scope, timeline, or review edits inside Deal Room...
                </span>
                <span className="w-8 h-8 rounded-full bg-[#1C1917] text-white flex items-center justify-center shrink-0">
                  <Send size={13} />
                </span>
              </div>
            </div>
          </div>

          {/* Right: Heading + Benefits List */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-black uppercase tracking-[0.25em] text-[#EA580C] mb-3">
              Built-In Deal Chat
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#1C1917] leading-[1.06] mb-8">
              Negotiate, Review &amp;
              <br />
              Adjust Timelines{' '}
              <span className="font-sans italic font-extrabold text-[#EA580C]">
                In One Chat.
              </span>
            </h2>

            <div className="divide-y divide-stone-200 border-t border-b border-stone-200">
              {[
                {
                  title: 'Negotiate Terms Directly',
                  desc: 'Discuss deliverables, hooks, and creative expectations with the brand before locking in.'
                },
                {
                  title: 'Clear Revision Reviews',
                  desc: 'Receive actionable edit feedback right alongside your watermarked preview.'
                },
                {
                  title: 'Free Will to Adjust Timelines',
                  desc: 'Mutually extend or update delivery deadlines whenever shoots or shipping need extra time.'
                },
                {
                  title: 'Everything Logged in One Place',
                  desc: 'No scattered WhatsApp threads or lost emails every agreement stays inside your Deal Room.'
                }
              ].map((benefit) => (
                <div key={benefit.title} className="py-4 sm:py-5">
                  <h3 className="font-display text-base sm:text-lg font-extrabold text-[#1C1917] mb-1">
                    {benefit.title}
                  </h3>
                  <p className="text-stone-600 text-sm leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Dark Closing Band */}
      <section className="bg-[#090A0C] text-white py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div className="max-w-xl">
            <p className="text-[11px] font-black uppercase tracking-[0.25em] text-[#EA580C] mb-4">
              Start Creating Today
            </p>
            <h2 className="font-moderustic text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight mb-4">
              Your creativity deserves transparent and guaranteed payouts.
            </h2>
            <p className="text-stone-400 text-base sm:text-lg leading-relaxed">
              Join GrowFox free, complete your verification, and apply to live campaigns built for micro &amp; mid-range creators.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-4 shrink-0">
            <Link
              to="/register"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#EA580C] hover:bg-orange-600 text-white text-xs font-black uppercase tracking-widest transition-all"
            >
              Join as a Creator <ArrowRight size={15} />
            </Link>
            <Link
              to="/for-brands"
              className="text-xs font-bold text-stone-400 hover:text-white transition-colors"
            >
              Hiring creators? Read the Brand Journey →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ForCreators;
