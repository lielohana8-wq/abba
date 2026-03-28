import { UserRole, SubscriptionTier, type NavItem } from '@/types';

export const SIDEBAR_WIDTH = 280;
export const SIDEBAR_COLLAPSED_WIDTH = 72;

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: 'Dashboard',
    roles: [UserRole.FACTORY_ADMIN, UserRole.MANAGER, UserRole.EMPLOYEE],
  },
  {
    label: 'Ideas',
    href: '/ideas',
    icon: 'Lightbulb',
    roles: [UserRole.FACTORY_ADMIN, UserRole.MANAGER, UserRole.EMPLOYEE],
  },
  {
    label: 'Idea Chat',
    href: '/chat',
    icon: 'Chat',
    roles: [UserRole.FACTORY_ADMIN, UserRole.MANAGER, UserRole.EMPLOYEE],
  },
  {
    label: 'AI Generator',
    href: '/ai-generator',
    icon: 'AutoAwesome',
    tier: SubscriptionTier.ADVANCED,
  },
  {
    label: 'ROI Calculator',
    href: '/roi',
    icon: 'Calculate',
    roles: [UserRole.FACTORY_ADMIN, UserRole.MANAGER],
  },
  {
    label: 'Innovation Map',
    href: '/innovation-map',
    icon: 'Map',
    tier: SubscriptionTier.PREMIUM,
  },
  {
    label: 'Leaderboard',
    href: '/leaderboard',
    icon: 'EmojiEvents',
  },
  {
    label: 'Campaigns',
    href: '/campaigns',
    icon: 'Campaign',
    roles: [UserRole.FACTORY_ADMIN, UserRole.MANAGER],
  },
  {
    label: 'Implementation',
    href: '/tracking',
    icon: 'Timeline',
    roles: [UserRole.FACTORY_ADMIN, UserRole.MANAGER],
  },
  {
    label: 'Analytics',
    href: '/analytics',
    icon: 'BarChart',
    roles: [UserRole.FACTORY_ADMIN, UserRole.MANAGER],
  },
  {
    label: 'Knowledge Base',
    href: '/knowledge-base',
    icon: 'MenuBook',
  },
  {
    label: 'Help Center',
    href: '/help',
    icon: 'HelpOutline',
  },
];

export const ADMIN_NAV_ITEMS: NavItem[] = [
  {
    label: 'Factory Settings',
    href: '/settings/factory',
    icon: 'Factory',
    roles: [UserRole.FACTORY_ADMIN],
  },
  {
    label: 'Employees',
    href: '/settings/employees',
    icon: 'People',
    roles: [UserRole.FACTORY_ADMIN, UserRole.MANAGER],
  },
  {
    label: 'Subscription',
    href: '/settings/subscription',
    icon: 'CreditCard',
    roles: [UserRole.FACTORY_ADMIN],
  },
];

export const IDEA_STATUS_CONFIG: Record<
  string,
  { label: string; color: string; bgColor: string }
> = {
  SUBMITTED: { label: 'Submitted', color: '#3B82F6', bgColor: '#EFF6FF' },
  UNDER_REVIEW: { label: 'Under Review', color: '#F59E0B', bgColor: '#FFFBEB' },
  APPROVED: { label: 'Approved', color: '#10B981', bgColor: '#ECFDF5' },
  REJECTED: { label: 'Rejected', color: '#EF4444', bgColor: '#FEF2F2' },
  IN_IMPLEMENTATION: { label: 'In Progress', color: '#8B5CF6', bgColor: '#F5F3FF' },
  COMPLETED: { label: 'Completed', color: '#059669', bgColor: '#D1FAE5' },
};

export const SUBSCRIPTION_TIERS = [
  {
    tier: SubscriptionTier.BASIC,
    name: 'Basic',
    price: 300,
    features: [
      'Idea submission & tracking',
      'Employee management',
      'Basic analytics dashboard',
      'Knowledge base',
      'Help center',
    ],
  },
  {
    tier: SubscriptionTier.ADVANCED,
    name: 'Advanced',
    price: 500,
    features: [
      'Everything in Basic',
      'AI Idea Generator',
      'ROI Calculator',
      'Innovation campaigns',
      'Leaderboard & gamification',
      'Duplicate detection',
    ],
  },
  {
    tier: SubscriptionTier.PREMIUM,
    name: 'Premium',
    price: 700,
    features: [
      'Everything in Advanced',
      'Innovation heatmap',
      'Advanced analytics',
      'Implementation tracking',
      'Idea chat with auto-conversion',
      'Priority support',
    ],
  },
];
