import { IdeaStatus, UserRole, SubscriptionTier } from '@/types';

// ─── Idea Status Workflow ────────────────────────────────────
// Defines valid status transitions

export const STATUS_TRANSITIONS: Record<string, string[]> = {
  SUBMITTED: ['UNDER_REVIEW', 'REJECTED'],
  UNDER_REVIEW: ['APPROVED', 'REJECTED', 'SUBMITTED'],
  APPROVED: ['IN_IMPLEMENTATION', 'REJECTED'],
  REJECTED: ['SUBMITTED'], // Allow resubmission
  IN_IMPLEMENTATION: ['COMPLETED', 'APPROVED'],
  COMPLETED: [], // Terminal state
};

export function canTransitionTo(currentStatus: string, newStatus: string): boolean {
  return STATUS_TRANSITIONS[currentStatus]?.includes(newStatus) ?? false;
}

// ─── Role Permissions ────────────────────────────────────────

export const ROLE_HIERARCHY: UserRole[] = [
  UserRole.SUPER_ADMIN,
  UserRole.FACTORY_ADMIN,
  UserRole.MANAGER,
  UserRole.EMPLOYEE,
];

export function hasMinimumRole(userRole: UserRole, requiredRole: UserRole): boolean {
  return ROLE_HIERARCHY.indexOf(userRole) <= ROLE_HIERARCHY.indexOf(requiredRole);
}

// ─── Feature Gates ───────────────────────────────────────────

export const TIER_FEATURES: Record<string, SubscriptionTier> = {
  'ai-generator': SubscriptionTier.ADVANCED,
  'duplicate-detection': SubscriptionTier.ADVANCED,
  'roi-calculator': SubscriptionTier.BASIC,
  'innovation-map': SubscriptionTier.PREMIUM,
  'implementation-tracking': SubscriptionTier.PREMIUM,
  'advanced-analytics': SubscriptionTier.ADVANCED,
  'idea-chat': SubscriptionTier.PREMIUM,
  'campaigns': SubscriptionTier.ADVANCED,
  'leaderboard': SubscriptionTier.BASIC,
  'knowledge-base': SubscriptionTier.BASIC,
};

export const TIER_HIERARCHY: SubscriptionTier[] = [
  SubscriptionTier.BASIC,
  SubscriptionTier.ADVANCED,
  SubscriptionTier.PREMIUM,
];

export function hasTierAccess(
  currentTier: SubscriptionTier,
  requiredTier: SubscriptionTier
): boolean {
  return (
    TIER_HIERARCHY.indexOf(currentTier) >= TIER_HIERARCHY.indexOf(requiredTier)
  );
}

// ─── Subscription Pricing ────────────────────────────────────

export const SUBSCRIPTION_PRICING = {
  BASIC: { monthly: 300, yearly: 3000, savings: 600 },
  ADVANCED: { monthly: 500, yearly: 5000, savings: 1000 },
  PREMIUM: { monthly: 700, yearly: 7000, savings: 1400 },
} as const;

// ─── ROI Defaults ────────────────────────────────────────────

export const ROI_DEFAULTS = {
  laborCostPerHour: 25,
  materialCostUnit: 1,
  energyCostUnit: 0.12,
  weeksPerYear: 52,
  monthsPerYear: 12,
  daysPerYear: 365,
} as const;

// ─── File Upload Limits ──────────────────────────────────────

export const UPLOAD_CONFIG = {
  maxFileSize: 10 * 1024 * 1024, // 10MB
  maxFiles: 5,
  acceptedTypes: [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'video/mp4',
    'video/quicktime',
  ],
} as const;

// ─── Pagination ──────────────────────────────────────────────

export const PAGINATION = {
  defaultPageSize: 12,
  maxPageSize: 50,
  pageSizeOptions: [12, 24, 48],
} as const;
