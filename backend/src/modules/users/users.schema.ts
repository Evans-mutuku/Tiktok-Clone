import { z } from 'zod';

/** 3-24 chars: lowercase letters, numbers, underscores, dots. Input is trimmed and lowercased first. */
export const usernameSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(3, 'Username must be at least 3 characters')
  .max(24, 'Username must be at most 24 characters')
  .regex(/^[a-z0-9_.]+$/, 'Username may only contain lowercase letters, numbers, underscores and dots');

export const updateMeSchema = z
  .object({
    username: usernameSchema.optional(),
    displayName: z.string().trim().min(1, 'Display name cannot be empty').max(50).optional(),
    bio: z.string().trim().max(160, 'Bio must be at most 160 characters').nullable().optional(),
    avatarUrl: z.url('avatarUrl must be a valid URL').nullable().optional(),
  })
  .strict()
  .refine((v) => Object.keys(v).length > 0, { message: 'Provide at least one field to update' });

export const checkUsernameQuerySchema = z.object({ username: usernameSchema });

export const usernameParamsSchema = z.object({ username: z.string().trim().toLowerCase().min(1).max(24) });

export type UpdateMeInput = z.infer<typeof updateMeSchema>;
