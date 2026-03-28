import { create } from 'zustand';
import type { Employee, Factory, Subscription } from '@/types';
import { UserRole, SubscriptionTier, SubscriptionStatus } from '@/types';

// ─── Auth Store ──────────────────────────────────────────────

interface AuthState {
  user: Employee | null;
  factory: Factory | null;
  subscription: Subscription | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: Employee | null) => void;
  setFactory: (factory: Factory | null) => void;
  setSubscription: (sub: Subscription | null) => void;
  logout: () => void;
  hasRole: (role: UserRole) => boolean;
  hasTier: (tier: SubscriptionTier) => boolean;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  factory: null,
  subscription: null,
  isAuthenticated: false,
  isLoading: true,

  setUser: (user) => set({ user, isAuthenticated: !!user, isLoading: false }),
  setFactory: (factory) => set({ factory }),
  setSubscription: (subscription) => set({ subscription }),

  logout: () =>
    set({ user: null, factory: null, subscription: null, isAuthenticated: false }),

  hasRole: (role) => {
    const { user } = get();
    if (!user) return false;
    const hierarchy: UserRole[] = [
      UserRole.SUPER_ADMIN,
      UserRole.FACTORY_ADMIN,
      UserRole.MANAGER,
      UserRole.EMPLOYEE,
    ];
    return hierarchy.indexOf(user.role) <= hierarchy.indexOf(role);
  },

  hasTier: (tier) => {
    const { subscription } = get();
    if (!subscription || subscription.status !== SubscriptionStatus.ACTIVE) return false;
    const tierHierarchy: SubscriptionTier[] = [
      SubscriptionTier.BASIC,
      SubscriptionTier.ADVANCED,
      SubscriptionTier.PREMIUM,
    ];
    return tierHierarchy.indexOf(subscription.tier) >= tierHierarchy.indexOf(tier);
  },
}));

// ─── UI Store ────────────────────────────────────────────────

interface UIState {
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
  walkthroughActive: boolean;
  walkthroughStep: number;
  notificationCount: number;
  toggleSidebar: () => void;
  toggleCollapse: () => void;
  setWalkthrough: (active: boolean, step?: number) => void;
  setNotificationCount: (count: number) => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  sidebarCollapsed: false,
  walkthroughActive: false,
  walkthroughStep: 0,
  notificationCount: 0,

  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  toggleCollapse: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setWalkthrough: (active, step = 0) =>
    set({ walkthroughActive: active, walkthroughStep: step }),
  setNotificationCount: (count) => set({ notificationCount: count }),
}));

// ─── Ideas Filter Store ──────────────────────────────────────

interface IdeasFilterState {
  status: string | null;
  departmentId: string | null;
  search: string;
  campaignId: string | null;
  sortBy: 'createdAt' | 'estimatedSavings' | 'status';
  sortOrder: 'asc' | 'desc';
  page: number;
  pageSize: number;
  setFilter: (key: string, value: string | number | null) => void;
  resetFilters: () => void;
}

const defaultFilters = {
  status: null,
  departmentId: null,
  search: '',
  campaignId: null,
  sortBy: 'createdAt' as const,
  sortOrder: 'desc' as const,
  page: 1,
  pageSize: 12,
};

export const useIdeasFilterStore = create<IdeasFilterState>((set) => ({
  ...defaultFilters,
  setFilter: (key, value) => set((s) => ({ ...s, [key]: value, page: 1 })),
  resetFilters: () => set(defaultFilters),
}));
