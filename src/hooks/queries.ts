'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  ideasApi,
  employeesApi,
  analyticsApi,
  aiApi,
  campaignsApi,
  subscriptionsApi,
} from '@/services/api';
import type { IdeaFilters, IdeaFormData } from '@/types';

// ─── Query Keys ──────────────────────────────────────────────

export const queryKeys = {
  ideas: {
    all: ['ideas'] as const,
    list: (filters: IdeaFilters) => ['ideas', 'list', filters] as const,
    detail: (id: string) => ['ideas', 'detail', id] as const,
  },
  employees: {
    all: ['employees'] as const,
    list: (page: number) => ['employees', 'list', page] as const,
    detail: (id: string) => ['employees', 'detail', id] as const,
  },
  analytics: {
    dashboard: ['analytics', 'dashboard'] as const,
    departments: ['analytics', 'departments'] as const,
    savings: (period: string) => ['analytics', 'savings', period] as const,
  },
  campaigns: {
    all: ['campaigns'] as const,
    detail: (id: string) => ['campaigns', 'detail', id] as const,
  },
  subscription: ['subscription'] as const,
};

// ─── Ideas Hooks ─────────────────────────────────────────────

export function useIdeas(filters: IdeaFilters) {
  return useQuery({
    queryKey: queryKeys.ideas.list(filters),
    queryFn: () => ideasApi.list(filters),
  });
}

export function useIdea(id: string) {
  return useQuery({
    queryKey: queryKeys.ideas.detail(id),
    queryFn: () => ideasApi.get(id),
    enabled: !!id,
  });
}

export function useCreateIdea() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: IdeaFormData) => ideasApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.ideas.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.analytics.dashboard });
    },
  });
}

export function useUpdateIdeaStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status, note }: { id: string; status: string; note?: string }) =>
      ideasApi.updateStatus(id, status, note),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.ideas.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.ideas.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: queryKeys.analytics.dashboard });
    },
  });
}

// ─── Employees Hooks ─────────────────────────────────────────

export function useEmployees(page = 1) {
  return useQuery({
    queryKey: queryKeys.employees.list(page),
    queryFn: () => employeesApi.list(page),
  });
}

export function useEmployee(id: string) {
  return useQuery({
    queryKey: queryKeys.employees.detail(id),
    queryFn: () => employeesApi.get(id),
    enabled: !!id,
  });
}

export function useCreateEmployee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: unknown) => employeesApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.employees.all });
    },
  });
}

// ─── Analytics Hooks ─────────────────────────────────────────

export function useDashboardAnalytics() {
  return useQuery({
    queryKey: queryKeys.analytics.dashboard,
    queryFn: () => analyticsApi.dashboard(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useSavingsTimeline(period: 'week' | 'month' | 'quarter' | 'year') {
  return useQuery({
    queryKey: queryKeys.analytics.savings(period),
    queryFn: () => analyticsApi.savingsTimeline(period),
  });
}

// ─── AI Hooks ────────────────────────────────────────────────

export function useAIGenerateIdeas() {
  return useMutation({
    mutationFn: ({ problem, department }: { problem: string; department: string }) =>
      aiApi.generateIdeas(problem, department),
  });
}

export function useCheckDuplicate() {
  return useMutation({
    mutationFn: ({ title, description }: { title: string; description: string }) =>
      aiApi.checkDuplicate(title, description),
  });
}

// ─── Campaigns Hooks ─────────────────────────────────────────

export function useCampaigns() {
  return useQuery({
    queryKey: queryKeys.campaigns.all,
    queryFn: () => campaignsApi.list(),
  });
}

export function useCreateCampaign() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: unknown) => campaignsApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.campaigns.all });
    },
  });
}

// ─── Subscription Hooks ──────────────────────────────────────

export function useSubscription() {
  return useQuery({
    queryKey: queryKeys.subscription,
    queryFn: () => subscriptionsApi.current(),
  });
}

export function useUpgradeSubscription() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (tier: string) => subscriptionsApi.upgrade(tier),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.subscription });
    },
  });
}
