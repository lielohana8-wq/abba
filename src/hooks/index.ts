'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { useAuthStore } from '@/store';
import type { IdeaFilters, SubscriptionTier, UserRole } from '@/types';

// ─── Debounce Hook ───────────────────────────────────────────

export function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}

// ─── Pagination Hook ─────────────────────────────────────────

interface UsePaginationOptions {
  totalItems: number;
  pageSize: number;
  initialPage?: number;
}

export function usePagination({ totalItems, pageSize, initialPage = 1 }: UsePaginationOptions) {
  const [page, setPage] = useState(initialPage);
  const totalPages = Math.ceil(totalItems / pageSize);

  const goToPage = useCallback(
    (p: number) => setPage(Math.max(1, Math.min(p, totalPages))),
    [totalPages]
  );

  return {
    page,
    totalPages,
    goToPage,
    nextPage: () => goToPage(page + 1),
    prevPage: () => goToPage(page - 1),
    hasNext: page < totalPages,
    hasPrev: page > 1,
  };
}

// ─── Permission Hook ─────────────────────────────────────────

export function usePermission() {
  const { hasRole, hasTier } = useAuthStore();

  return {
    canManageIdeas: hasRole('MANAGER' as UserRole),
    canManageEmployees: hasRole('FACTORY_ADMIN' as UserRole),
    canViewAnalytics: hasRole('MANAGER' as UserRole),
    canManageCampaigns: hasRole('MANAGER' as UserRole),
    canUseAI: hasTier('ADVANCED' as SubscriptionTier),
    canViewMap: hasTier('PREMIUM' as SubscriptionTier),
    canTrackImplementation: hasTier('PREMIUM' as SubscriptionTier),
    isAdmin: hasRole('FACTORY_ADMIN' as UserRole),
  };
}

// ─── ROI Calculator Hook ─────────────────────────────────────

interface ROIInputs {
  timeSavedHours: number;
  materialSavings: number;
  energySavings: number;
  laborCostPerHour: number;
  materialCostUnit: number;
  energyCostUnit: number;
}

export function useROICalculator() {
  const [inputs, setInputs] = useState<ROIInputs>({
    timeSavedHours: 0,
    materialSavings: 0,
    energySavings: 0,
    laborCostPerHour: 25,
    materialCostUnit: 1,
    energyCostUnit: 0.12,
  });

  const updateInput = useCallback((key: keyof ROIInputs, value: number) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  }, []);

  const laborSaving = inputs.timeSavedHours * inputs.laborCostPerHour * 52;
  const materialSaving = inputs.materialSavings * inputs.materialCostUnit * 12;
  const energySaving = inputs.energySavings * inputs.energyCostUnit * 365;
  const totalYearlySavings = laborSaving + materialSaving + energySaving;

  return {
    inputs,
    updateInput,
    results: { laborSaving, materialSaving, energySaving, totalYearlySavings },
  };
}

// ─── Walkthrough Hook ────────────────────────────────────────

interface WalkthroughStep {
  target: string;
  title: string;
  content: string;
  placement: 'top' | 'bottom' | 'left' | 'right';
}

const WALKTHROUGH_STEPS: WalkthroughStep[] = [
  {
    target: '[data-tour="sidebar"]',
    title: 'Navigation',
    content: 'Use the sidebar to navigate between modules. Each section has unique tools.',
    placement: 'right',
  },
  {
    target: '[data-tour="submit-idea"]',
    title: 'Submit an Idea',
    content: 'Click here to submit a new improvement idea for your factory.',
    placement: 'bottom',
  },
  {
    target: '[data-tour="ideas-list"]',
    title: 'Track Your Ideas',
    content: 'View all submitted ideas and their current status here.',
    placement: 'top',
  },
  {
    target: '[data-tour="leaderboard"]',
    title: 'Leaderboard',
    content: 'See how you rank among fellow innovators based on idea impact.',
    placement: 'left',
  },
];

export function useWalkthrough() {
  const [active, setActive] = useState(false);
  const [step, setStep] = useState(0);

  const start = useCallback(() => {
    setStep(0);
    setActive(true);
  }, []);

  const next = useCallback(() => {
    if (step < WALKTHROUGH_STEPS.length - 1) {
      setStep((s) => s + 1);
    } else {
      setActive(false);
    }
  }, [step]);

  const prev = useCallback(() => {
    setStep((s) => Math.max(0, s - 1));
  }, []);

  const stop = useCallback(() => setActive(false), []);

  return {
    active,
    step,
    currentStep: active ? WALKTHROUGH_STEPS[step] : null,
    totalSteps: WALKTHROUGH_STEPS.length,
    start,
    next,
    prev,
    stop,
  };
}

// ─── Interval Hook ───────────────────────────────────────────

export function useInterval(callback: () => void, delay: number | null) {
  const savedCallback = useRef(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay === null) return;
    const id = setInterval(() => savedCallback.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
}
