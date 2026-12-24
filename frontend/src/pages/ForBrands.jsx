import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowRight, ArrowUpRight, Coins, Package, Play, Plus, RotateCcw, ShieldCheck, Sparkles, Zap } from 'lucide-react';

const heroCategories = {
  Beauty: {
    budget: '3,000–7,500 ',
    location: 'Delhi NCR',
    followers: '10k–100k',
    delivery: '≤5 Days',
    creator1: { name: 'Ananya P.', city: 'UGC' },
    creator2: { name: 'Ajay A.', city: 'Tech' },
    creator3: { name: 'Trisha C.', city: 'Lifestyle' }
  },
  Fashion: {
    budget: '4,000–9,000 ',
    location: 'Mumbai',
    followers: '15k–120k',
    delivery: '≤6 Days',
    creator1: { name: 'Riya K.', city: 'Mumbai' },
    creator2: { name: 'Meera N.', city: 'Pune' },
    creator3: { name: 'Tara S.', city: 'Bengaluru' }
  },
  Tech: {
    budget: '5,000–12,000 ',
    location: 'Bengaluru',
    followers: '10k–85k',
    delivery: '≤5 Days',
    creator1: { name: 'Aarav M.', city: 'Bengaluru' },
    creator2: { name: 'Kabir D.', city: 'Noida' },
    creator3: { name: 'Devika R.', city: 'Hyderabad' }
  }
};

const ForBrands = () => {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('Beauty');
  const [campaignModel, setCampaignModel] = useState('ugc');
  const [needsProduct, setNeedsProduct] = useState(true);
  const [returnProduct, setReturnProduct] = useState(true);
  const [selectedApplicant, setSelectedApplicant] = useState(0);
  const activePreset = heroCategories[selectedCategory];

  const sampleApplicants = [
    {
      name: 'Riya Kapoor',
      avatar: '/pgenz.webp',
      stats: '32.4K · 4.8% Eng.',
      deals: '6 Verified Deals',
      niche: 'Skincare & Beauty UGC',
      pitch: '“I can shoot a crisp 30s daylight hook + texture close-up reel within 4 days of receiving the parcel.”',
      work: ['/portfolio-skincare.webp', '/portfolio-unboxing.webp']
    },
    {
      name: 'Ananya Sharma',
      avatar: '/procard.webp',
      stats: '24K · 5.2% Eng.',
      deals: '4 Verified Deals',
      niche: 'Lifestyle & Routine Reels',
      pitch: '“Happy to deliver both a Hindi/English voiceover cut and raw B-roll hooks for your ad testing.”',
      work: ['/portfolio-lifestyle.webp', '/portfolio-skincare.webp']
    },
    {
      name: 'Meera Nair',
      avatar: '/creator-hero-model.webp',
      stats: '18.5K · 4.5% Eng.',
      deals: '3 Verified Deals',
      niche: 'Tech & Unboxing UGC',
      pitch: '“Clean studio lighting setup ready can send the watermarked preview in 72 hours.”',
      work: ['/portfolio-studio.webp', '/portfolio-unboxing.webp']
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917] font-sans selection:bg-orange-100 selection:text-[#EA580C]">
      <style>{`
        @keyframes brandHeroFade {
          0% {
            opacity: 0;
            transform: translateY(18px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes brandCardRise {
          0% {
            opacity: 0;
            transform: translateY(36px) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .brand-hero-fade {
          animation: brandHeroFade 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .brand-hero-fade-delay {
          animation: brandHeroFade 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both;
        }
        .brand-col-center {
          animation: brandCardRise 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.12s both;
        }
        .brand-col-mid {
          animation: brandCardRise 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;
        }
        .brand-col-outer {
          animation: brandCardRise 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.28s both;
        }
        @media (prefers-reduced-motion: reduce) {
          .brand-hero-fade,
          .brand-hero-fade-delay,
          .brand-col-center,
          .brand-col-mid,
          .brand-col-outer {
            animation: none;
          }
        }
      `}</style>
      {/* 1. Editorial Hero (5-Column Staggered Collage + Creator Discovery Info) */}
      <header className="max-w-[1380px] mx-auto px-4 sm:px-8 pt-8 pb-16 sm:pt-12 sm:pb-24">
        {/* Top Row: Circular Play Badge + Centered 2-Line Headline + Avatar Stack */}
        <div className="brand-hero-fade flex flex-col md:flex-row items-center justify-between gap-6 mb-8 sm:mb-10">
          {/* Left: Circular Rotating Text Badge */}
          <a
            href="#brand-flow"
            className="group relative w-20 h-20 flex items-center justify-center shrink-0"
            aria-label="Learn how GrowFox works"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full animate-[spin_18s_linear_infinite]">
              <defs>
                <path
                  id="brandCirclePath"
                  d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                />
              </defs>
              <text className="fill-[#1C1917] text-[8.2px] font-bold uppercase tracking-[0.22em]">
                <textPath href="#brandCirclePath">
                  HOW GROWFOX WORKS • UGC FLOW •
                </textPath>
              </text>
            </svg>
            <span className="absolute w-8 h-8 rounded-full bg-[#1C1917] group-hover:bg-[#EA580C] text-white flex items-center justify-center transition-colors">
              <Play size={12} className="fill-white ml-0.5" />
            </span>
          </a>

          {/* Center: Bold 2-Line Headline */}
          <div className="text-center max-w-3xl">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-black tracking-[-0.03em] text-[#1C1917] leading-[1.04]">
              What Kind of Creator
              <br />
              Does Your <span className="text-[#EA580C]">Brand</span> Need?
            </h1>
          </div>

          {/* Right: Overlapping Creator Avatars + Plus */}
          <Link
            to={user ? '/creators' : '/register'}
            className="flex items-center -space-x-2.5 shrink-0 group"
            title="Explore verified creators"
          >
            <img
              src="/creator_avatar_1775540021005.webp"
              alt="Verified creator"
              width={40}
              height={40}
              decoding="async"
              className="w-10 h-10 rounded-full object-cover border-2 border-[#FAF9F6]"
            />
            <img
              src="/brand_avatar_1775539904640.webp"
              alt="Verified creator"
              width={40}
              height={40}
              decoding="async"
              className="w-10 h-10 rounded-full object-cover border-2 border-[#FAF9F6]"
            />
            <span className="w-10 h-10 rounded-full bg-[#1C1917] group-hover:bg-[#EA580C] text-white flex items-center justify-center border-2 border-[#FAF9F6] transition-colors">
              <Plus size={16} />
            </span>
          </Link>
        </div>

        {/* Interactive Discovery Spec Strip (from Image 2 Info) */}
        <div className="brand-hero-fade-delay max-w-5xl mx-auto mb-10 sm:mb-0 flex flex-col items-center justify-center gap-2.5 sm:gap-3">
          <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl border border-[#1C1917]/15 bg-white shadow-xs">
            <span className="text-[10px] font-black uppercase tracking-wider text-stone-400 mr-1">
              Category
            </span>
            {Object.keys(heroCategories).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1 rounded-full text-xs font-bold transition-colors ${selectedCategory === cat
                  ? 'bg-[#EA580C] text-white'
                  : 'text-[#1C1917] hover:bg-orange-50'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full sm:w-auto">
            <div className="px-3.5 py-2.5 rounded-2xl border border-[#1C1917]/15 bg-white text-left">
              <span className="block text-[9px] font-black uppercase tracking-wider text-stone-400">
                Location
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#1C1917] whitespace-nowrap">
                {activePreset.location}
              </span>
            </div>

            <div className="px-3.5 py-2.5 rounded-2xl border border-[#1C1917]/15 bg-white text-left">
              <span className="block text-[9px] font-black uppercase tracking-wider text-stone-400">
                Budget
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#EA580C] whitespace-nowrap">
                {activePreset.budget}
              </span>
            </div>

            <div className="px-3.5 py-2.5 rounded-2xl border border-[#1C1917]/15 bg-white text-left">
              <span className="block text-[9px] font-black uppercase tracking-wider text-stone-400">
                Followers
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#1C1917] whitespace-nowrap">
                {activePreset.followers}
              </span>
            </div>

            <div className="px-3.5 py-2.5 rounded-2xl border border-[#1C1917]/15 bg-white text-left">
              <span className="block text-[9px] font-black uppercase tracking-wider text-stone-400">
                Delivery Time
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#1C1917] whitespace-nowrap">
                {activePreset.delivery}
              </span>
            </div>
          </div>
        </div>

        {/* 5-Column Staggered Collage on Desktop | 3-Column Staggered Collage on Mobile (Col 1 & Col 5 hidden on mobile) */}
        <div className="grid grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-4 lg:gap-5 items-start">
          {/* Col 1 (Hidden on mobile): Tall Vibrant Orange Creator Card + Bottom Amber Spec Card */}
          <div className="brand-col-outer hidden lg:flex flex-col gap-4 sm:gap-5">
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#FF7A2F] to-[#FF9B54] h-[300px] sm:h-[330px] shadow-md">
              <img
                src="/progenz.webp"
                alt={activePreset.creator1.name}
                width={560}
                height={774}
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/95 px-3.5 py-2.5 flex items-center justify-between shadow-sm">
                <div>
                  <p className="font-moderustic font-extrabold text-sm text-[#1C1917] leading-tight">
                    Ananya
                  </p>
                  <p className="text-[11px] text-stone-500">{activePreset.creator1.city}</p>
                </div>
                <span className="text-xs font-black text-[#EA580C]">
                  Pune
                </span>
              </div>
            </div>

            <div className="rounded-3xl bg-[#FBBF24] p-5 h-[145px] flex flex-col justify-between text-[#1C1917] shadow-sm">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#1C1917]/70">
                Open Funds Briefs
              </span>
              <div>
                <p className="text-xs font-semibold text-[#1C1917]/80 mt-0.5">
                  Shown upfront before creators pitch
                </p>
              </div>
            </div>
          </div>

          {/* Col 2: Tall Mint/Sage Creator Card (Stepped Down) */}
          <div className="brand-col-mid mt-6 sm:mt-10 lg:mt-14">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-indigo-300 h-[195px] sm:h-[320px] lg:h-[410px] shadow-md">
              <img
                src="/malegenz.webp"
                alt={activePreset.creator2.name}
                width={560}
                height={996}
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-1.5 sm:inset-x-3 bottom-1.5 sm:bottom-3 rounded-xl sm:rounded-2xl bg-white/95 px-2 sm:px-3.5 py-1.5 sm:py-2.5 flex items-center justify-between gap-1 shadow-sm">
                <div className="min-w-0">
                  <p className="font-moderustic font-extrabold text-[10px] sm:text-sm text-[#1C1917] leading-tight truncate">
                    Ajay
                  </p>
                  <p className="text-[9px] sm:text-[11px] text-stone-500 truncate">{activePreset.creator2.city}</p>
                </div>
                <span className="hidden sm:inline text-xs font-black text-[#EA580C] shrink-0">
                  Nashik
                </span>
              </div>
            </div>
          </div>

          {/* Col 3 (Center): Sparkle Mark + Golden Creator Card + Dark Pill CTA */}
          <div className="brand-col-center flex flex-col items-center gap-3 sm:gap-5 lg:mt-4">
            <span className="hidden lg:flex w-9 h-9 rounded-full text-[#EA580C] items-center justify-center">
            </span>

            <div className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-[#F59E0B] h-[175px] sm:h-[260px] lg:h-[300px] shadow-md">
              <img
                src="/ggenz.webp"
                alt={activePreset.creator3.name}
                width={560}
                height={850}
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-1.5 sm:inset-x-3 bottom-1.5 sm:bottom-3 rounded-xl sm:rounded-2xl bg-white/95 px-2 sm:px-3.5 py-1.5 sm:py-2.5 flex items-center justify-between gap-1 shadow-sm">
                <div className="min-w-0">
                  <p className="font-moderustic font-extrabold text-[10px] sm:text-sm text-[#1C1917] leading-tight truncate">
                    Trisha
                  </p>
                  <p className="text-[9px] sm:text-[11px] text-stone-500 truncate">{activePreset.creator3.city}</p>
                </div>
                <span className="hidden sm:inline text-xs font-black text-[#EA580C] shrink-0">
                  Mumbai
                </span>
              </div>
            </div>

            <div className="hidden lg:flex flex-col items-center gap-2.5 w-full">
              <Link
                to={user ? '/creators' : '/register'}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#1C1917] hover:bg-[#EA580C] text-white text-xs font-black uppercase tracking-wider transition-colors shadow-lg"
              >
                Find My Creators <ArrowUpRight size={15} />
              </Link>
              <Link
                to="/register"
                className="text-xs font-bold text-stone-600 hover:text-[#EA580C] transition-colors"
              >
                or Launch a Campaign →
              </Link>
            </div>
          </div>

          {/* Col 4: Tall Sky-Blue / Lavender UGC Flow Card (Stepped Down) */}
          <div className="brand-col-mid mt-6 sm:mt-10 lg:mt-14">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#A5D8F3] h-[195px] sm:h-[320px] lg:h-[410px] shadow-md">
              <img
                src="/fgenz.webp"
                alt="Watermarked draft review on GrowFox"
                width={560}
                height={1014}
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-1.5 sm:inset-x-3 bottom-1.5 sm:bottom-3 rounded-xl sm:rounded-2xl bg-white/95 px-2 sm:px-3.5 py-1.5 sm:py-2.5 flex items-center justify-between gap-1 shadow-sm">
                <div className="min-w-0">
                  <p className="font-moderustic font-extrabold text-[10px] sm:text-sm text-[#1C1917] leading-tight truncate">
                    Annu
                  </p>
                  <p className="text-[9px] sm:text-[11px] text-stone-500 truncate">Fashion</p>
                </div>
                <span className="hidden sm:inline text-xs font-black text-[#EA580C] shrink-0">
                  Lucknow
                </span>
              </div>
            </div>
          </div>

          {/* Col 5 (Hidden on mobile): Top UGC Physical Product Card + Bottom Dark Card */}
          <div className="brand-col-outer hidden lg:flex flex-col gap-4 sm:gap-5">
            <div className="relative rounded-3xl overflow-hidden bg-[#C7E6C5] h-[300px] sm:h-[330px] shadow-md">
              <img
                src="/foodz.webp"
                alt="Physical product UGC campaign"
                width={560}
                height={996}
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/95 px-3.5 py-2.5 flex items-center justify-between shadow-sm">
                <div>
                  <p className="font-moderustic font-extrabold text-sm text-[#1C1917] leading-tight">
                    Raj
                  </p>
                  <p className="text-[11px] text-stone-500">Food</p>
                </div>
                <span className="text-xs font-black text-[#EA580C]">
                  Indore
                </span>
              </div>
            </div>

            <div className="rounded-3xl bg-[#14533C] p-5 h-[145px] flex flex-col justify-between text-white shadow-sm">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-200">
                Locked Safety Net
              </span>
              <div>
                <p className="font-display font-extrabold text-lg leading-tight">
                  10-Day Auto-Release
                </p>
                <p className="text-xs text-emerald-100/85 mt-0.5">
                  Funds stay protected until delivery
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile CTA below 3-column staggered collage */}
        <div className="lg:hidden flex flex-col items-center gap-2.5 mt-7">
          <Link
            to={user ? '/creators' : '/register'}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#1C1917] hover:bg-[#EA580C] text-white text-xs font-black uppercase tracking-wider transition-colors shadow-lg"
          >
            Find My Creators <ArrowUpRight size={15} />
          </Link>
          <Link
            to="/register"
            className="text-xs font-bold text-stone-600 hover:text-[#EA580C] transition-colors"
          >
            or Launch a Campaign →
          </Link>
        </div>
      </header>

      {/* 1A. Find the Creator That Suits Your Brand (Brand Problems vs. GrowFox Solutions) */}
      <section className="bg-[#F5F4F0] py-20 sm:py-28 px-4 sm:px-8 border-t border-stone-200/80">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mb-12 sm:mb-16">
            <p className="text-[11px] font-black uppercase tracking-[0.25em] text-[#EA580C] mb-3">
              Smart Creator Discovery
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.03em] text-[#1C1917] leading-[1.06]">
              Find the Creator That{' '}
              <span className="font-sans italic font-extrabold text-[#EA580C]">
                Suits
              </span>{' '}
              Your Brand.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
            {/* Left: Problems Faced by Brands */}
            <div className="border-t-2 border-stone-300 pt-6">
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-stone-500 mb-6">
                Without GrowFox · Brand Hiring Pain
              </p>
              <div className="divide-y divide-stone-200 border-b border-stone-200">
                {[
                  {
                    title: 'Unverified Profiles & Fake Reach',
                    desc: 'Hard to tell which micro creators are authentic and actually deliver quality UGC.'
                  },
                  {
                    title: 'Slow Cold DMs & Ghosting',
                    desc: 'Messaging dozens of creators manually only to wait days for replies or get ignored.'
                  },
                  {
                    title: 'Opaque Rates & Agency Markups',
                    desc: 'Endless back-and-forth over pricing, inconsistent quotes, and high middleman fees.'
                  },
                  {
                    title: 'Risky Advances & Unreturned Samples',
                    desc: 'Paying upfront or shipping physical products with no structured tracking or accountability.'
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

            {/* Right: Solved by GrowFox */}
            <div className="rounded-3xl bg-white border border-orange-200/90 p-7 sm:p-9 shadow-lg shadow-orange-500/5">
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#EA580C] mb-6">
                Solved by GrowFox · Built for Brands
              </p>
              <div className="divide-y divide-stone-100 border-b border-stone-100 mb-7">
                {[
                  {
                    title: 'KYC-Verified Creator Profiles',
                    desc: 'Browse Aadhaar & Instagram-verified micro and mid-range creators filtered by niche, city, and UGC portfolio.'
                  },
                  {
                    title: 'Direct Pitches in One Place',
                    desc: 'Post a brief once and review ready-to-shoot applicants no scattered DM outreach.'
                  },
                  {
                    title: 'Transparent Campaign Fund',
                    desc: 'Display your exact budget upfront so aligned creators apply without rate guesswork.'
                  },
                  {
                    title: 'Watermarks & Return Tracking',
                    desc: 'Fund stay locked in until you approve the watermarked preview (and confirm return, if enabled).'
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
                to={user ? '/creators' : '/register'}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-black uppercase tracking-wider transition-colors shadow-md shadow-orange-500/15"
              >
                Find Verified Creators <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 1A-2. Know More Before You Lock Coins (3-Column Minimal Divider Grid) */}
      <section className="bg-white py-20 sm:py-28 px-4 sm:px-8 border-t border-stone-200/80">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-12 sm:mb-14">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#1C1917] leading-[1.08] mb-3">
              Know more before you pay.
            </h2>
            <p className="text-stone-500 text-sm sm:text-base font-medium">
              The creator may look right. Make sure the collaboration fits your brief too.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-0 mb-12 sm:mb-14">
            {[
              ['UGC Portfolio', 'Verified Deals Done', 'City & Location'],
              ['Campaign Funds', 'Instagram Reach', 'Engagement Rate'],
              ['Content Niche', 'Physical vs. Digital Fit', 'Aadhaar KYC Status']
            ].map((col, colIdx) => (
              <div key={colIdx} className="divide-y divide-stone-200 border-t border-stone-200">
                {col.map((label) => (
                  <div key={label} className="py-5">
                    <p className="font-display font-bold text-base sm:text-lg text-[#1C1917]">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-5 sm:gap-7">
            <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#1C1917]">
              See. Compare. Choose with confidence.
            </p>
            <Link
              to={user ? '/creators' : '/register'}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-black uppercase tracking-wider border border-[#1C1917] shadow-[3px_3px_0px_#1C1917] transition-all"
            >
              Explore Creators
            </Link>
          </div>
        </div>
      </section>

      {/* 1A-3. Creator Profile Transparency (Copy Left + GrowFox Profile Card Right) */}
      <section className="bg-[#F5F4F0] py-20 sm:py-28 px-4 sm:px-8 border-t border-stone-200/80">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Everything You Ask Answered Upfront */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#1C1917] leading-[1.08] mb-8">
              Every Brands Question.
              <br />
              <span className="font-sans italic font-extrabold text-[#EA580C]">
                Answered
              </span>{' '}
              Upfront.
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 mb-8">
              {[
                [
                  { q: '“Are they actually verified?”', a: 'Aadhaar KYC.' },
                  { q: '“Can I see past UGC work?”', a: 'Portfolio Tab.' },
                  { q: '“What niche & city are they in?”', a: 'On Profile.' }
                ],
                [
                  { q: '“What’s their real reach?”', a: 'Verified Stats.' },
                  { q: '“Have they finished real deals?”', a: 'Deals Done.' },
                  { q: '“Will they fit our budget?”', a: 'Open Fund.' }
                ]
              ].map((col, idx) => (
                <div key={idx} className="divide-y divide-stone-200 border-t border-b border-stone-200">
                  {col.map((row) => (
                    <div
                      key={row.q}
                      className="py-4 flex items-center justify-between gap-3 text-xs sm:text-sm"
                    >
                      <span className="text-stone-500 font-medium">{row.q}</span>
                      <span className="font-display font-extrabold text-[#1C1917] shrink-0">
                        {row.a}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#1C1917] leading-snug">
              Spend your time picking the right creator not chasing basic details in DMs.
            </p>
          </div>

          {/* Right: GrowFox Creator Profile Card */}
          <div className="lg:col-span-5">
            <div className="max-w-sm mx-auto lg:ml-auto rounded-3xl bg-white border-2 border-[#1C1917] shadow-[5px_5px_0px_#1C1917] overflow-hidden">
              <div className="relative h-64 bg-orange-50 overflow-hidden">
                <img
                  src="/procard.webp"
                  alt="Riya Kapoor verified creator profile"
                  width={640}
                  height={640}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-white/95 text-emerald-700 text-[10px] font-extrabold">
                    KYC Verified
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <h3 className="font-display text-xl font-extrabold text-[#1C1917]">
                  Riya Kapoor
                </h3>
                <p className="text-xs text-stone-500 font-medium mt-0.5 mb-4">
                  Skincare &amp; Lifestyle UGC · Mumbai
                </p>

                <div className="divide-y divide-stone-100 border-t border-stone-100 text-xs sm:text-sm">
                  {[
                    { label: 'Instagram Reach', value: '32.4K · 4.8% Eng.' },
                    { label: 'Verified Deals Done', value: '6 Completed' },
                    { label: 'Portfolio Clips', value: '4 UGC Samples' },
                    { label: 'Campaign Fit', value: 'Physical & Digital' }
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="py-2.5 flex items-center justify-between gap-3"
                    >
                      <span className="text-stone-400 font-medium">{item.label}</span>
                      <span className="font-bold text-[#1C1917]">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1B. Campaign Creation Flow (Digital / Shoutout vs. Physical UGC & Delivery) */}
      <section className="relative overflow-hidden bg-[#FAF9F6] py-20 sm:py-28 px-4 sm:px-8 border-t border-stone-200/80">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Explanation */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-black uppercase tracking-[0.25em] text-[#EA580C] mb-3">
              Campaign Creation Flow
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#1C1917] leading-[1.06] mb-8">
              Launch Digital or
              <br />
              Physical UGC{' '}
              <span className="font-sans italic font-extrabold text-[#EA580C]">
                Your Way.
              </span>
            </h2>

            <div className="divide-y divide-stone-200 border-t border-b border-stone-200 mb-7">
              {[
                {
                  title: 'Digital / Shoutout Campaigns',
                  desc: 'No physical product needed. The deal production clock begins immediately once funded.'
                },
                {
                  title: 'UGC Creator Deal (Physical or No-Product)',
                  desc: 'Ship a physical product with external courier tracking the shoot timer pauses until the creator confirms delivery or pick No Product Needed to start right away.'
                },
                {
                  title: 'Optional Return Parcel & Open Budget',
                  desc: 'Sending a high-value sample or gadget? Tick Product Must Be Returned After Shoot so holds funds until video approval and return confirmation.'
                }
              ].map((item) => (
                <div key={item.title} className="py-4 sm:py-5">
                  <h3 className="font-display text-base sm:text-lg font-extrabold text-[#1C1917] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-stone-600 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-black uppercase tracking-wider transition-colors shadow-md shadow-orange-500/15"
            >
              Create Your Campaign <ArrowUpRight size={14} />
            </Link>
          </div>

          {/* Right: Interactive Campaign Creation Mockup */}
          <div className="lg:col-span-7 relative">
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute -top-5 -right-5 w-20 h-20 rounded-2xl bg-[#FF8A00]/20 rotate-[14deg]"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute -bottom-5 -left-5 w-20 h-20 rounded-2xl bg-[#995ed9]/20 -rotate-[12deg]"
            />

            <div className="relative rounded-3xl bg-white border border-stone-200/90 p-5 sm:p-7 shadow-xl shadow-stone-900/5 space-y-5">
              {/* Header */}
              <div className="flex items-center gap-2.5 pb-3 border-b border-stone-100">
                <span className="w-7 h-7 rounded-lg bg-orange-50 text-[#EA580C] flex items-center justify-center">
                  <Package size={15} />
                </span>
                <span className="text-xs font-black uppercase tracking-[0.14em] text-[#1C1917]">
                  Collaboration Type &amp; Delivery
                </span>
              </div>

              {/* Campaign Model Selector */}
              <div>
                <p className="text-xs font-bold text-stone-700 mb-2.5">
                  Campaign Model
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setCampaignModel('digital')}
                    className={`text-left p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-start gap-3 ${campaignModel === 'digital'
                      ? 'border-[#EA580C] bg-orange-50/40'
                      : 'border-stone-200 hover:border-stone-300 bg-white'
                      }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${campaignModel === 'digital'
                        ? 'bg-[#EA580C] text-white'
                        : 'bg-stone-100 text-stone-500'
                        }`}
                    >
                      <Zap size={15} />
                    </span>
                    <div>
                      <p className="font-display font-extrabold text-sm text-[#1C1917]">
                        Digital / Shoutout
                      </p>
                      <p className="text-[11px] text-stone-500 leading-snug mt-0.5">
                        No physical products. Instant production clock locked funding.
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCampaignModel('ugc')}
                    className={`text-left p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-start gap-3 ${campaignModel === 'ugc'
                      ? 'border-[#EA580C] bg-orange-50/40'
                      : 'border-stone-200 hover:border-stone-300 bg-white'
                      }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${campaignModel === 'ugc'
                        ? 'bg-[#EA580C] text-white'
                        : 'bg-stone-100 text-stone-500'
                        }`}
                    >
                      <Package size={15} />
                    </span>
                    <div>
                      <p className="font-display font-extrabold text-sm text-[#1C1917]">
                        UGC Creator Deal
                      </p>
                      <p className="text-[11px] text-stone-500 leading-snug mt-0.5">
                        Dedicated UGC creation with optional external product delivery.
                      </p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Conditional Sub-Panel based on Campaign Model */}
              {campaignModel === 'digital' ? (
                <div className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4 sm:p-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="rounded-xl bg-white border border-stone-200 px-3.5 py-2.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                        Campaign Title
                      </p>
                      <p className="text-xs font-bold text-[#1C1917] mt-0.5">
                        Summer Tech Review
                      </p>
                    </div>
                    <div className="rounded-xl bg-white border border-stone-200 px-3.5 py-2.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                        Content Niche
                      </p>
                      <p className="text-xs font-bold text-[#1C1917] mt-0.5">
                        Technology &amp; Gadgets
                      </p>
                    </div>
                    <div className="rounded-xl bg-white border border-stone-200 px-3.5 py-2.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                        Preferred Location
                      </p>
                      <p className="text-xs font-bold text-[#1C1917] mt-0.5">
                        Remote · Pan-India
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-white border border-stone-200 px-4 py-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Coins size={16} className="text-[#EA580C]" />
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                          Campaign Budget
                        </p>
                        <p className="font-display font-extrabold text-sm text-[#1C1917]">
                          50,000
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-extrabold uppercase tracking-wider">
                      <ShieldCheck size={12} /> Funds-Secured Protection
                    </span>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4 sm:p-5 space-y-4">
                  <p className="text-[11px] font-black uppercase tracking-wider text-stone-700">
                    Does Creator Need a Physical Product to Shoot?
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setNeedsProduct(false)}
                      className={`text-left p-3.5 rounded-xl border bg-white transition-all cursor-pointer ${!needsProduct
                        ? 'border-[#EA580C] ring-1 ring-[#EA580C]'
                        : 'border-stone-200 hover:border-stone-300'
                        }`}
                    >
                      <p className="text-xs font-extrabold text-[#1C1917]">
                        No Product Needed
                      </p>
                      <p className="text-[11px] text-stone-500 mt-0.5 leading-snug">
                        Bypasses address sharing &amp; shipping. Deal clock starts right away!
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setNeedsProduct(true)}
                      className={`text-left p-3.5 rounded-xl border bg-white transition-all cursor-pointer ${needsProduct
                        ? 'border-[#EA580C] ring-1 ring-[#EA580C]'
                        : 'border-stone-200 hover:border-stone-300'
                        }`}
                    >
                      <p className="text-xs font-extrabold text-[#1C1917]">
                        Brand Ships Physical Product
                      </p>
                      <p className="text-[11px] text-stone-500 mt-0.5 leading-snug">
                        Creator gets parcel first. Shoot timer pauses until delivery confirmed.
                      </p>
                    </button>
                  </div>

                  {needsProduct && (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="rounded-xl bg-white border border-stone-200 px-3.5 py-2.5">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                            Product Name
                          </p>
                          <p className="text-xs font-bold text-[#1C1917] mt-0.5">
                            Wireless Noise-Cancelling Headphones
                          </p>
                        </div>
                        <div className="rounded-xl bg-white border border-stone-200 px-3.5 py-2.5">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                            Product Value (₹)
                          </p>
                          <p className="text-xs font-bold text-[#1C1917] mt-0.5">
                            ₹4,999
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setReturnProduct((prev) => !prev)}
                        className="w-full text-left rounded-xl bg-white border border-stone-200 p-3.5 flex items-start gap-3 cursor-pointer"
                      >
                        <span
                          className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center text-[10px] font-black shrink-0 ${returnProduct
                            ? 'bg-[#2563EB] text-white'
                            : 'border border-stone-300 bg-white'
                            }`}
                        >
                          {returnProduct ? '✓' : ''}
                        </span>
                        <div>
                          <p className="text-xs font-extrabold text-[#1C1917] flex items-center gap-1.5">
                            <RotateCcw size={12} className="text-[#EA580C]" />
                            Product Must Be Returned After Shoot
                          </p>
                          <p className="text-[11px] text-stone-500 mt-0.5 leading-snug">
                            {returnProduct
                              ? 'Locked funds hold until video approval AND return warehouse delivery confirmation.'
                              : 'Creator keeps the product after shoot no return parcel needed.'}
                          </p>
                        </div>
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 1C. Sort Multiple Applicants by Profile & Verified Work */}
      <section className="relative overflow-hidden bg-[#F5F4F0] py-20 sm:py-28 px-4 sm:px-8 border-t border-stone-200/80">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Interactive Applicant Shortlisting Mockup */}
          <div className="lg:col-span-6 relative">
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute -top-5 -left-5 w-20 h-20 rounded-2xl bg-[#995ed9]/20 -rotate-[12deg]"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute -bottom-5 -right-5 w-20 h-20 rounded-2xl bg-[#FF8A00]/20 rotate-[14deg]"
            />

            <div className="relative rounded-3xl bg-white border border-stone-200/90 p-5 sm:p-6 shadow-xl shadow-stone-900/5 space-y-4">
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-stone-100">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.14em] text-[#1C1917]">
                    Campaign Applicants
                  </p>
                  <p className="text-[11px] text-stone-500">
                    Click any creator to inspect profile &amp; work
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-orange-50 text-[#EA580C] text-[10px] font-black uppercase tracking-wider">
                  12 Pitches
                </span>
              </div>

              {/* Applicant List */}
              <div className="space-y-2.5">
                {sampleApplicants.map((applicant, idx) => {
                  const isActive = selectedApplicant === idx;
                  return (
                    <button
                      key={applicant.name}
                      type="button"
                      onClick={() => setSelectedApplicant(idx)}
                      className={`w-full text-left p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${isActive
                        ? 'border-[#EA580C] bg-orange-50/40'
                        : 'border-stone-200/80 hover:border-stone-300 bg-white'
                        }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={applicant.avatar}
                          alt={applicant.name}
                          width={40}
                          height={40}
                          loading="lazy"
                          decoding="async"
                          className="w-10 h-10 rounded-full object-cover object-top border border-stone-200 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-display font-extrabold text-sm text-[#1C1917] truncate">
                            {applicant.name}
                          </p>
                          <p className="text-[11px] text-stone-500 truncate">
                            {applicant.stats} · {applicant.deals}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shrink-0 ${isActive
                          ? 'bg-[#EA580C] text-white'
                          : 'bg-stone-100 text-stone-600'
                          }`}
                      >
                        {isActive ? 'Inspecting' : 'View'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Selected Applicant Profile & Work Preview */}
              <div className="rounded-2xl bg-[#FAF9F6] border border-stone-200/80 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold text-[#EA580C] uppercase tracking-wider">
                    {sampleApplicants[selectedApplicant].niche}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                    KYC Verified
                  </span>
                </div>
                <p className="text-xs text-stone-600 italic leading-relaxed">
                  {sampleApplicants[selectedApplicant].pitch}
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {sampleApplicants[selectedApplicant].work.map((imgSrc, wIdx) => (
                    <div
                      key={wIdx}
                      className="rounded-xl overflow-hidden aspect-[4/3] bg-stone-200"
                    >
                      <img
                        src={imgSrc}
                        alt="Creator work sample"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Heading + Benefits */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-black uppercase tracking-[0.25em] text-[#EA580C] mb-3">
              Applicant Shortlisting
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#1C1917] leading-[1.06] mb-8">
              Sort Applicants by
              <br />
              Real Profiles &amp;{' '}
              <span className="font-sans italic font-extrabold text-[#EA580C]">
                Verified Work.
              </span>
            </h2>

            <div className="divide-y divide-stone-200 border-t border-b border-stone-200 mb-7">
              {[
                {
                  title: 'Compare Pitches Side by Side',
                  desc: 'Review multiple creator applications in one clean queue with follower reach, engagement, and pitch notes.'
                },
                {
                  title: 'Inspect Profiles & Portfolio Clips',
                  desc: 'Open any applicant’s KYC-verified profile to see their past GrowFox deals and real UGC samples before deciding.'
                },
                {
                  title: 'Select & Lock in One Click',
                  desc: 'Shortlist the best creator for your brief, lock campaign funds into secured-funds, and open the Deal Room.'
                }
              ].map((item) => (
                <div key={item.title} className="py-4 sm:py-5">
                  <h3 className="font-display text-base sm:text-lg font-extrabold text-[#1C1917] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-stone-600 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1C1917] hover:bg-[#EA580C] text-white text-xs font-black uppercase tracking-wider transition-colors"
            >
              Start Reviewing Creators <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 1D. Brand Deal Security Flow (Minimal Dark Spec Card + Numbered Step List) */}
      <section id="brand-flow" className="bg-[#11100F] text-white py-20 sm:py-28 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] max-w-xl mb-12 sm:mb-16">
            Every transfers
            <br />
            only when{' '}
            <span className="text-[#FF8A00]">approved.</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left: Minimal Brand Guardrails Spec Card */}
            <div className="lg:col-span-5 rounded-3xl border border-white/15 bg-white/[0.02] p-6 sm:p-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-stone-400 mb-4">
                Brand Guardrails:
              </p>
              <div className="divide-y divide-white/10">
                {[
                  { label: 'Selection', value: 'Accept Creator First' },
                  { label: 'Secure-lock', value: 'Lock Funds Before Shoot' },
                  { label: 'Briefing', value: 'Scripts & Drive Docs' },
                  { label: 'Preview', value: 'Watermarked Draft Review' },
                  { label: 'Release', value: 'Transfer Only on Approval' }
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

            {/* Right: Clean Numbered Brand Security Flow (01 -> 06) */}
            <div className="lg:col-span-7 divide-y divide-white/10 border-t border-b border-white/10">
              {[
                { num: '01', text: 'Select the verified creator for your brief' },
                { num: '02', text: 'Lock campaign funds into GrowFox secured-funds' },
                { num: '03', text: 'Share shoot instructions & script documents' },
                { num: '04', text: 'Review the creator’s watermarked preview' },
                { num: '05', text: 'Approve the final cut (and return, if enabled)' },
                { num: '06', text: 'Transfer securely & unlock clean master', highlight: true }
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

      {/* 1E. Active Collaborations in One Place */}
      <section className="bg-[#FFF4EB] py-20 sm:py-28 px-4 sm:px-8 border-t border-orange-200/60">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#1C1917] leading-[1.08] mb-10 sm:mb-12">
            GrowFox puts every collaboration in one place.
          </h2>

          <div className="rounded-3xl bg-white border-2 border-[#1C1917] shadow-[5px_5px_0px_#1C1917] overflow-hidden">
            {/* Table Header */}
            <div className="px-6 sm:px-8 py-4 border-b border-stone-200 flex items-center justify-between gap-4">
              <p className="font-display font-extrabold text-sm sm:text-base text-[#1C1917]">
                Active collaborations
              </p>
              <span className="text-xs font-semibold text-stone-400">
                5 active deals
              </span>
            </div>

            {/* Collaboration Rows */}
            <div className="divide-y divide-stone-200/80">
              {[
                {
                  name: 'Riya Kapoor',
                  avatar: '/heroM.webp',
                  meta: '1 UGC reel · Beauty',
                  status: 'Watermarked Preview',
                  badgeClass: 'bg-orange-50 text-[#EA580C]'
                },
                {
                  name: 'Aarav Mehta',
                  avatar: '/fgenz.webp',
                  meta: '2 reels · Tech & Audio',
                  status: 'Awaiting Parcel',
                  badgeClass: 'bg-stone-100 text-stone-600'
                },
                {
                  name: 'Ananya Sharma',
                  avatar: '/creator-hero-model.webp',
                  meta: '1 reel + 3 stories · Skincare',
                  status: 'Master Delivered',
                  badgeClass: 'bg-emerald-50 text-emerald-700'
                },
                {
                  name: 'Himanshu yelane',
                  avatar: '/foodz.webp',
                  meta: '3 product videos · Lifestyle',
                  status: 'Revision Requested',
                  badgeClass: 'bg-amber-50 text-amber-700'
                },
                {
                  name: 'Kabir Sharma',
                  avatar: '/creator-avatar.webp',
                  meta: '1 UGC ad · Fashion',
                  status: 'Funds Released',
                  badgeClass: 'bg-[#1C1917] text-white'
                }
              ].map((row) => (
                <div
                  key={row.name}
                  className="px-6 sm:px-8 py-4 flex items-center justify-between gap-4 hover:bg-[#FAF9F6] transition-colors"
                >
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    <img
                      src={row.avatar}
                      alt={row.name}
                      width={44}
                      height={44}
                      loading="lazy"
                      decoding="async"
                      className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover object-top border border-stone-200 bg-orange-50 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-display font-bold text-sm sm:text-base text-[#1C1917] truncate">
                        {row.name}
                      </p>
                      <p className="text-xs text-stone-500 truncate">
                        {row.meta}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold shrink-0 ${row.badgeClass}`}
                  >
                    {row.status}
                  </span>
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
              Start Collaborating
            </p>
            <h2 className="font-moderustic text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight mb-4">
              Launch your first UGC or creator campaign with confidence.
            </h2>
            <p className="text-stone-400 text-base sm:text-lg leading-relaxed">
              Create your brand account, verify your company, and connect with verified micro &amp; mid-range creators today.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-4 shrink-0">
            <Link
              to="/register"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#EA580C] hover:bg-orange-600 text-white text-xs font-black uppercase tracking-widest transition-all"
            >
              Create Brand Account <ArrowRight size={15} />
            </Link>
            <Link
              to="/for-creators"
              className="text-xs font-bold text-stone-400 hover:text-white transition-colors"
            >
              Are you a Creator? View Creator Journey →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ForBrands;
