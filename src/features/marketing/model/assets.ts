/**
 * Centralized registry for marketing assets and remote CDN URLs.
 * Keeps URLs consistent and prevents hardcoded strings scattered across components.
 */

export const CDN_BASE = "https://cdn.prod.website-files.com/646bbbfbff79188751a8200e/";

export const MARKETING_ASSETS = {
  logo: "/brand/busmora-logo.svg",
  contextIcon: "/marketing/context.svg",
  platforms: [
    "/marketing/platform-meta.svg",
    "/marketing/platform-google.svg",
    "/marketing/platform-bing.svg",
    "/marketing/platform-linkedin.svg",
    "/marketing/platform-tiktok.svg",
    "/marketing/platform-pinterest.svg",
    "/marketing/platform-twitter.svg",
    "/marketing/platform-adwords.svg",
  ],
  // Hero section
  heroScreenBottomMask: `${CDN_BASE}646c73bc4ceb1cb290beb679_screen-bottom-mask_line.svg`,
  heroDashboardPlaceholder: "/marketing/hero-dashboard-placeholder.png",

  // Instant ads section
  adCards: [
    `${CDN_BASE}66ba0bea4ae9342452d70d2b_Group%2029663.avif`,
    `${CDN_BASE}66ba0bea3bd7f8e72a51eb56_Group%2029664.avif`,
    `${CDN_BASE}66ba0beae2a311df03be5447_Group%2029666.avif`,
    `${CDN_BASE}66ba0bea4a2b95f15f43076c_Group%2029041.avif`,
  ] as const,
  aiFeaturesWrap: `${CDN_BASE}66ba0f13979d4f272794fabe_ai-features-wrap.avif`,
  connectorFourImages: `${CDN_BASE}66ba10e890528ae9e52e1ee1_4-images.avif`,
  approvalFiveImages: `${CDN_BASE}66bc92f88b3bc7302e96c4fa_ayn-5img.avif`,

  // Infinite reach section
  waveEffect: `${CDN_BASE}648acc21e116506857d82308_wave-effect.svg`,

  // One tool section
  featurePhone: "/marketing/feature-phone.png",
  tickSvg: `${CDN_BASE}646e4ca16449a5d25461f8d0_tick.svg`,
  graphFeature: `${CDN_BASE}646e5591d07523a57df5fdbb_graph-feature-5.svg`,

  process: {
    background: `${CDN_BASE}646f473912e13b067016e3c1_bg-process.svg`,
    fieldDecoration: `${CDN_BASE}6474cfa338dfb06968c91afa_left-upper-dec.svg`,
    reviewPhone: "/marketing/process-review-phone.png",
    firstCustomer: `${CDN_BASE}6474ccbacb8c5f94d80f193a_objective-1.svg`,
    inquiries: `${CDN_BASE}6474ccba71ac3e2d252ab774_objective-2.svg`,
    conversion: `${CDN_BASE}6474ccbaa492e20907578d20_objective-3.svg`,
    postDraft: `${CDN_BASE}6475096e78d8cf253979c483_step-4-3.svg`,
    research: `${CDN_BASE}6475096e94e6d473cb9cbf42_step-4-4.svg`,
  },

  testimonialsBackground: `${CDN_BASE}6479fe71499f9e90e810f014_testimonials-bg.svg`,

  // Interactive tabs screenshots
  tabs: {
    chat: `${CDN_BASE}66ba2f6c4b673648260fa549_Mask%20Group%20169.avif`,
    roadmap: `${CDN_BASE}66ba2ee7686d49059e73b3e8_Mask%20Group%20167.avif`,
    brain: `${CDN_BASE}66ba2ee78f85a030df434f95_Mask%20Group%20168.avif`,
  },

  // Bottom CTA
  ctaScreenPreview: `${CDN_BASE}66bb2500c020bf4626780426_Group%2029751.avif`,
} as const;
