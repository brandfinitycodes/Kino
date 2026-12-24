export const SITE_URL = 'https://growfox.biz';

export const DEFAULT_SEO = {
  title: 'GrowFox | Micro Influencer Marketing & Brand Collaboration Platform',
  description:
    'Discover verified creators, launch high-ROI influencer marketing campaigns, and collaborate seamlessly with secured milestone payments on GrowFox.',
  ogTitle: 'GrowFox | Premier Influencer Marketing & Brand Collaboration Platform',
  ogDescription:
    'Connect with verified creators and launch performance-driven brand campaigns with secured milestone payments.',
  robots: 'index, follow',
};

export const PUBLIC_ROUTE_SEO = {
  '/': {
    ...DEFAULT_SEO,
  },
  '/for-creators': {
    title: 'For Creators | Transparent Brand & UGC Deals for Micro & Mid-Range Creators | GrowFox',
    description:
      'GrowFox connects micro and mid-range creators with verified brands. See transparent campaign funds upfront, handle physical UGC shipping cleanly, and get paid.',
    robots: 'index, follow',
  },
  '/for-brands': {
    title: 'For Brands | Hire Micro & Mid-Range Creators & Ship UGC Safely | GrowFox',
    description:
      'Launch transparent Digital and physical-product UGC campaigns with verified micro & mid-range creators, fund lock protection, and watermarked draft reviews on GrowFox.',
    robots: 'index, follow',
  },
  '/campaigns': {
    title: 'Explore Paid Brand Campaigns & UGC Collaborations | GrowFox',
    description:
      'Browse active influencer marketing and UGC campaigns on GrowFox. Filter by niche, budget, and deliverables to apply directly to verified brands.',
    robots: 'index, follow',
  },
  '/creators': {
    title: 'Discover Verified Micro & Mid-Range Creators | GrowFox',
    description:
      'Find vetted UGC and social media creators across niches on GrowFox. Review portfolios, engagement metrics, and collaborate with protected milestone payments.',
    robots: 'index, follow',
  },
  '/brands': {
    title: 'Partner Brands Launching Creator Campaigns | GrowFox',
    description:
      'Explore verified D2C and consumer brands actively hiring creators for paid sponsorships and UGC production on GrowFox.',
    robots: 'index, follow',
  },
  '/brand-handbook': {
    title: 'Brand Handbook | How to Run High-ROI Creator Campaigns | GrowFox',
    description:
      'Step-by-step guide for brands on crafting creator briefs, vetting micro-influencers, locking escrow funds, and approving UGC deliverables on GrowFox.',
    robots: 'index, follow',
  },
  '/creator-guidelines': {
    title: 'Creator Guidelines | Build Your Portfolio & Land Paid Brand Deals | GrowFox',
    description:
      'Learn how to optimize your creator profile, pitch brands effectively, submit watermarked drafts, and receive guaranteed payouts on GrowFox.',
    robots: 'index, follow',
  },
  '/register': {
    title: 'Create a GrowFox Account | Join as a Brand or Creator',
    description:
      'Sign up on GrowFox as a brand to hire vetted creators or as an influencer to unlock paid brand sponsorships and UGC collaborations.',
    robots: 'index, follow',
  },
  '/login': {
    title: 'Sign In to GrowFox | Influencer & Brand Collaboration Hub',
    description:
      'Log in to your GrowFox account to manage creator campaigns, active brand deals, deliverables, and milestone payouts.',
    robots: 'index, follow',
  },
  '/terms': {
    title: 'Terms of Service | GrowFox',
    description:
      'Read the GrowFox Terms of Service governing creator collaborations, brand campaigns, escrow milestone payments, and platform usage.',
    robots: 'index, follow',
  },
  '/privacy': {
    title: 'Privacy Policy | GrowFox',
    description:
      'Learn how GrowFox collects, protects, and uses creator and brand account information across our influencer collaboration platform.',
    robots: 'index, follow',
  },
  '/refund-policy': {
    title: 'Refund & Cancellation Policy | GrowFox',
    description:
      'Review GrowFox policies for campaign deposits, milestone escrow locks, creator cancellations, and brand refunds.',
    robots: 'index, follow',
  },
};

const DYNAMIC_PUBLIC_PATTERNS = [
  {
    pattern: /^\/campaigns\/[^/]+$/,
    meta: {
      title: 'Campaign Details | Apply for Paid Brand Deal | GrowFox',
      description:
        'View campaign deliverables, creator requirements, and secured payout details on GrowFox.',
      robots: 'index, follow',
    },
  },
  {
    pattern: /^\/creators\/[^/]+$/,
    meta: {
      title: 'Creator Profile & UGC Portfolio | GrowFox',
      description:
        'Explore verified creator metrics, past brand collaborations, and UGC portfolio work on GrowFox.',
      robots: 'index, follow',
    },
  },
  {
    pattern: /^\/brands\/[^/]+$/,
    meta: {
      title: 'Brand Profile & Active Creator Campaigns | GrowFox',
      description:
        'Discover brand overview, active creator campaigns, and verified collaboration history on GrowFox.',
      robots: 'index, follow',
    },
  },
];

export const PRIVATE_ROUTE_PREFIXES = [
  '/creator-dashboard',
  '/brand-dashboard',
  '/admin-dashboard',
  '/aadhaar-verification',
  '/kyc-onboarding',
  '/kyc-verification',
  '/kyc',
  '/notifications',
  '/instagram-oauth',
];

/**
 * Normalizes a route pathname so canonical URLs match sitemap.xml (no trailing slash except '/').
 */
export function normalizeCanonicalPath(pathname = '/') {
  const withoutQueryOrHash = String(pathname).split(/[?#]/)[0] || '/';
  const collapsed = withoutQueryOrHash.replace(/\/{2,}/g, '/');
  if (collapsed === '/' || collapsed === '') {
    return '/';
  }
  return collapsed.replace(/\/+$/, '') || '/';
}

/**
 * Resolves full SEO metadata and self-referencing canonical URL for any route pathname.
 */
export function resolveRouteSeo(pathname = '/') {
  const cleanPath = normalizeCanonicalPath(pathname);
  const canonicalUrl = `${SITE_URL}${cleanPath}`;

  if (PUBLIC_ROUTE_SEO[cleanPath]) {
    const entry = PUBLIC_ROUTE_SEO[cleanPath];
    return {
      title: entry.title,
      description: entry.description,
      ogTitle: entry.ogTitle || entry.title,
      ogDescription: entry.ogDescription || entry.description,
      robots: entry.robots || 'index, follow',
      canonicalUrl,
      cleanPath,
    };
  }

  const dynamicMatch = DYNAMIC_PUBLIC_PATTERNS.find(({ pattern }) => pattern.test(cleanPath));
  if (dynamicMatch) {
    return {
      title: dynamicMatch.meta.title,
      description: dynamicMatch.meta.description,
      ogTitle: dynamicMatch.meta.title,
      ogDescription: dynamicMatch.meta.description,
      robots: dynamicMatch.meta.robots,
      canonicalUrl,
      cleanPath,
    };
  }

  return {
    title: DEFAULT_SEO.title,
    description: DEFAULT_SEO.description,
    ogTitle: DEFAULT_SEO.ogTitle,
    ogDescription: DEFAULT_SEO.ogDescription,
    robots: 'noindex, nofollow',
    canonicalUrl,
    cleanPath,
  };
}
