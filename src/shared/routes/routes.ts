/** Central route registry. Components must never hardcode application URLs. */
export const ROUTES = {
  LANDING: "/",
  SITEMAP: "/sitemap.xml",
  MARKETING: {
    HOME: "#home",
    FEATURES: "#features",
    PROCESS: "#workflow",
    FAQ: "#faq",
    PRICING: "#pricing",
    DEMO: "#product-demo",
  },
  LEGAL: {
    TERMS: "/terms",
    PRIVACY: "/privacy",
  },
  DOCS: "/docs",
  SOCIAL: {
    LINKEDIN: "https://www.linkedin.com",
  },
  AUTH: {
    LOGIN: "/login",
    REGISTER: "/register",
    GOOGLE_RETURN: "/auth/google/return",
  },
  ONBOARDING: "/onboarding",
  MARKETING_DIRECTOR: {
    ROOT: "/employee",
    CHAT: (conversationId: string) => `/employee/${conversationId}`,
  },
  ROADMAP: {
    ROOT: "/roadmap",
    STEP: (stepId: string) => `/roadmap/steps/${stepId}`,
  },
  BRAIN: {
    ROOT: "/brain",
    CANDIDATES: "/brain/candidates",
    ITEM: (itemId: string) => `/brain/items/${itemId}`,
  },
  DELIVERABLES: {
    ROOT: "/deliverables",
    DOCUMENT: (documentId: string) => `/deliverables/${documentId}`,
  },
  SCHEDULING: {
    ROOT: "/scheduling",
    REVIEW: "/scheduling/review",
    POST: (postId: string) => `/scheduling/posts/${postId}`,
  },
  SETTINGS: "/settings",
} as const;

export type Routes = typeof ROUTES;
