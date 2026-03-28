import { z } from 'zod';

// ─── Auth ────────────────────────────────────────────────────

export const phoneSchema = z.object({
  phone: z
    .string()
    .min(8, 'Phone number is too short')
    .max(20, 'Phone number is too long')
    .regex(/^\+?[\d\s()-]+$/, 'Invalid phone number format'),
});

export const verifyCodeSchema = z.object({
  phone: z.string(),
  code: z
    .string()
    .length(6, 'Code must be 6 digits')
    .regex(/^\d+$/, 'Code must only contain digits'),
});

// ─── Ideas ───────────────────────────────────────────────────

export const createIdeaSchema = z.object({
  title: z
    .string()
    .min(5, 'Title must be at least 5 characters')
    .max(200, 'Title must not exceed 200 characters'),
  description: z
    .string()
    .min(20, 'Description must be at least 20 characters')
    .max(5000, 'Description must not exceed 5000 characters'),
  departmentId: z.string().uuid('Invalid department'),
  campaignId: z.string().uuid().optional().nullable(),
  mediaUrls: z.array(z.string().url()).optional(),
});

export const updateIdeaStatusSchema = z.object({
  status: z.enum([
    'SUBMITTED',
    'UNDER_REVIEW',
    'APPROVED',
    'REJECTED',
    'IN_IMPLEMENTATION',
    'COMPLETED',
  ]),
  note: z.string().max(500).optional(),
});

// ─── Employees ───────────────────────────────────────────────

export const createEmployeeSchema = z.object({
  fullName: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must not exceed 100 characters'),
  phone: z
    .string()
    .min(8)
    .max(20)
    .regex(/^\+?[\d\s()-]+$/),
  departmentId: z.string().uuid(),
  jobTitle: z
    .string()
    .min(2, 'Job title is required')
    .max(100),
  employeeCode: z
    .string()
    .min(2)
    .max(20)
    .regex(/^[A-Za-z0-9-]+$/, 'Employee code must be alphanumeric'),
  role: z.enum(['EMPLOYEE', 'MANAGER', 'FACTORY_ADMIN']).default('EMPLOYEE'),
});

// ─── Campaigns ───────────────────────────────────────────────

export const createCampaignSchema = z
  .object({
    title: z
      .string()
      .min(5, 'Title must be at least 5 characters')
      .max(200),
    description: z
      .string()
      .min(10, 'Description is required')
      .max(2000),
    startDate: z.string().refine((d) => !isNaN(Date.parse(d)), 'Invalid date'),
    endDate: z.string().refine((d) => !isNaN(Date.parse(d)), 'Invalid date'),
    targetIdeas: z.number().int().min(1, 'Must target at least 1 idea').max(1000),
    tags: z.array(z.string().max(50)).max(10, 'Maximum 10 tags'),
  })
  .refine((data) => new Date(data.endDate) > new Date(data.startDate), {
    message: 'End date must be after start date',
    path: ['endDate'],
  });

// ─── ROI Calculator ─────────────────────────────────────────

export const roiCalculationSchema = z.object({
  ideaId: z.string().uuid().optional(),
  timeSavedHours: z.number().min(0).max(168, 'Cannot exceed 168 hours/week'),
  materialSavings: z.number().min(0),
  energySavings: z.number().min(0),
  laborCostPerHour: z.number().min(0).default(25),
  materialCostUnit: z.number().min(0).default(1),
  energyCostUnit: z.number().min(0).default(0.12),
});

// ─── Factory ─────────────────────────────────────────────────

export const updateFactorySchema = z.object({
  name: z.string().min(2).max(200).optional(),
  address: z.string().max(500).optional(),
  logoUrl: z.string().url().optional().nullable(),
});

// ─── Subscription ────────────────────────────────────────────

export const subscriptionActionSchema = z.object({
  action: z.enum(['upgrade', 'cancel', 'renew']),
  tier: z.enum(['BASIC', 'ADVANCED', 'PREMIUM']).optional(),
});

// ─── Type exports ────────────────────────────────────────────

export type PhoneInput = z.infer<typeof phoneSchema>;
export type VerifyCodeInput = z.infer<typeof verifyCodeSchema>;
export type CreateIdeaInput = z.infer<typeof createIdeaSchema>;
export type UpdateIdeaStatusInput = z.infer<typeof updateIdeaStatusSchema>;
export type CreateEmployeeInput = z.infer<typeof createEmployeeSchema>;
export type CreateCampaignInput = z.infer<typeof createCampaignSchema>;
export type ROICalculationInput = z.infer<typeof roiCalculationSchema>;
export type UpdateFactoryInput = z.infer<typeof updateFactorySchema>;
export type SubscriptionActionInput = z.infer<typeof subscriptionActionSchema>;
