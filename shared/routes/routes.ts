/**
 * Centralized Route Registry
 * 
 * Strict Rule: No hardcoded URL string literals anywhere in components, hooks, or navigation calls.
 * - Static routes are defined as strings.
 * - Dynamic routes are defined as functions returning strings.
 */

export const ROUTES = {
  // Public & Landing
  HOME: '/',
  LANDING: '/',

  // Authentication
  AUTH: {
    LOGIN: '/login',
    REGISTER: '/register',
    GOOGLE_RETURN: '/auth/google/return',
  },

  // Onboarding
  ONBOARDING: '/onboarding',

  // Marketing Director / Employee Chat
  MARKETING_DIRECTOR: {
    ROOT: '/employee',
    CHAT: (conversationId: string) => `/employee/${conversationId}`,
  },

  // Guided Roadmap
  ROADMAP: {
    ROOT: '/roadmap',
    STEP: (stepId: string) => `/roadmap/steps/${stepId}`,
  },

  // Business Brain
  BRAIN: {
    ROOT: '/brain',
    CANDIDATES: '/brain/candidates',
    CONCEPT: (conceptId: string) => `/brain/concepts/${conceptId}`,
  },

  // Deliverables & Documents
  DELIVERABLES: {
    ROOT: '/deliverables',
    DOCUMENT: (documentId: string) => `/deliverables/${documentId}`,
  },

  // Scheduling & Posts
  SCHEDULING: {
    ROOT: '/scheduling',
    REVIEW: '/scheduling/review',
    POST: (postId: string) => `/scheduling/posts/${postId}`,
  },

  // Settings
  SETTINGS: '/settings',
} as const;

export type Routes = typeof ROUTES;
