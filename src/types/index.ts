// ============================================================
// Factory Innovation Management System — Core Domain Types
// ============================================================

// ─── Enums ───────────────────────────────────────────────────

export enum IdeaStatus {
  SUBMITTED = 'SUBMITTED',
  UNDER_REVIEW = 'UNDER_REVIEW',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  IN_IMPLEMENTATION = 'IN_IMPLEMENTATION',
  COMPLETED = 'COMPLETED',
}

export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  FACTORY_ADMIN = 'FACTORY_ADMIN',
  MANAGER = 'MANAGER',
  EMPLOYEE = 'EMPLOYEE',
}

export enum SubscriptionTier {
  BASIC = 'BASIC',
  ADVANCED = 'ADVANCED',
  PREMIUM = 'PREMIUM',
}

export enum SubscriptionStatus {
  ACTIVE = 'ACTIVE',
  EXPIRED = 'EXPIRED',
  CANCELLED = 'CANCELLED',
  TRIAL = 'TRIAL',
}

export enum CampaignStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED',
  ARCHIVED = 'ARCHIVED',
}

export enum ChatMessageType {
  TEXT = 'TEXT',
  IMAGE = 'IMAGE',
  IDEA_SUBMISSION = 'IDEA_SUBMISSION',
  PROBLEM_REPORT = 'PROBLEM_REPORT',
}

// ─── Core Entities ───────────────────────────────────────────

export interface Factory {
  id: string;
  name: string;
  factoryCode: string;
  logoUrl: string | null;
  address: string | null;
  departments: Department[];
  subscription: Subscription | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Department {
  id: string;
  name: string;
  factoryId: string;
  color: string;
  ideaCount: number;
}

export interface Employee {
  id: string;
  fullName: string;
  phone: string;
  department: Department;
  departmentId: string;
  jobTitle: string;
  employeeCode: string;
  role: UserRole;
  factoryId: string;
  avatarUrl: string | null;
  totalIdeas: number;
  approvedIdeas: number;
  totalSavings: number;
  createdAt: Date;
}

export interface Idea {
  id: string;
  title: string;
  description: string;
  status: IdeaStatus;
  department: Department;
  departmentId: string;
  submittedBy: Employee;
  submittedById: string;
  factoryId: string;
  mediaUrls: string[];
  estimatedSavings: number | null;
  actualSavings: number | null;
  roiDetails: ROICalculation | null;
  duplicateOf: string | null;
  similarIdeas: string[];
  campaignId: string | null;
  implementationNotes: string | null;
  reviewedBy: string | null;
  reviewedAt: Date | null;
  completedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface ROICalculation {
  id: string;
  ideaId: string;
  timeSavedHours: number;
  materialSavings: number;
  energySavings: number;
  laborCostPerHour: number;
  materialCostUnit: number;
  energyCostUnit: number;
  estimatedYearlySavings: number;
  currency: string;
  calculatedAt: Date;
}

export interface Campaign {
  id: string;
  title: string;
  description: string;
  status: CampaignStatus;
  factoryId: string;
  startDate: Date;
  endDate: Date;
  targetIdeas: number;
  submittedIdeas: number;
  tags: string[];
  createdBy: string;
  createdAt: Date;
}

export interface Subscription {
  id: string;
  factoryId: string;
  tier: SubscriptionTier;
  status: SubscriptionStatus;
  monthlyPrice: number;
  startDate: Date;
  endDate: Date;
  autoRenew: boolean;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  factoryId: string;
  content: string;
  type: ChatMessageType;
  convertedIdeaId: string | null;
  mediaUrl: string | null;
  createdAt: Date;
}

export interface InnovationMapArea {
  id: string;
  name: string;
  factoryId: string;
  coordinates: { x: number; y: number; width: number; height: number };
  ideaCount: number;
  totalSavings: number;
  heatLevel: number; // 0-100
}

export interface LeaderboardEntry {
  rank: number;
  employee: Employee;
  totalIdeas: number;
  approvedIdeas: number;
  totalSavings: number;
  score: number;
}

export interface HelpArticle {
  id: string;
  title: string;
  content: string;
  category: string;
  tier: SubscriptionTier | null; // null = available to all
  order: number;
}

// ─── Analytics ───────────────────────────────────────────────

export interface DashboardAnalytics {
  totalIdeas: number;
  approvedIdeas: number;
  implementedIdeas: number;
  estimatedSavings: number;
  actualSavings: number;
  activeEmployees: number;
  ideasByStatus: Record<IdeaStatus, number>;
  ideasByDepartment: DepartmentAnalytics[];
  ideasOverTime: TimeSeriesPoint[];
  savingsOverTime: TimeSeriesPoint[];
  topContributors: LeaderboardEntry[];
  activeCampaigns: Campaign[];
}

export interface DepartmentAnalytics {
  department: Department;
  ideaCount: number;
  approvedCount: number;
  estimatedSavings: number;
}

export interface TimeSeriesPoint {
  date: string;
  value: number;
  label?: string;
}

// ─── AI Module Types ─────────────────────────────────────────

export interface AIGeneratorRequest {
  problemDescription: string;
  department: string;
  context?: string;
}

export interface AIGeneratedSuggestion {
  id: string;
  title: string;
  description: string;
  category: 'improvement' | 'optimization' | 'efficiency';
  confidence: number;
  estimatedImpact: 'low' | 'medium' | 'high';
}

export interface DuplicateDetectionResult {
  isDuplicate: boolean;
  confidence: number;
  similarIdeas: Array<{
    idea: Idea;
    similarity: number;
  }>;
  suggestion: 'merge' | 'improve' | 'unique';
}

// ─── API Types ───────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface IdeaFilters {
  status?: IdeaStatus;
  departmentId?: string;
  search?: string;
  campaignId?: string;
  dateFrom?: string;
  dateTo?: string;
  sortBy?: 'createdAt' | 'estimatedSavings' | 'status';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}

export interface AuthPayload {
  userId: string;
  factoryId: string;
  role: UserRole;
}

// ─── Form Types ──────────────────────────────────────────────

export interface IdeaFormData {
  title: string;
  description: string;
  departmentId: string;
  media?: File[];
  campaignId?: string;
}

export interface EmployeeFormData {
  fullName: string;
  phone: string;
  departmentId: string;
  jobTitle: string;
  employeeCode: string;
  role: UserRole;
}

export interface FactoryFormData {
  name: string;
  factoryCode: string;
  address?: string;
  departments: Array<{ name: string; color: string }>;
}

export interface CampaignFormData {
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  targetIdeas: number;
  tags: string[];
}

// ─── Navigation ──────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: number;
  tier?: SubscriptionTier;
  roles?: UserRole[];
  children?: NavItem[];
}

// ─── Walkthrough ─────────────────────────────────────────────

export interface WalkthroughStep {
  id: string;
  target: string;
  title: string;
  content: string;
  placement: 'top' | 'bottom' | 'left' | 'right';
}
