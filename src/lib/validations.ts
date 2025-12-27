import { z } from 'zod';

export const promiseSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: 'Name is required' })
    .max(100, { message: 'Name must be less than 100 characters' }),
  promise: z
    .string()
    .trim()
    .min(1, { message: 'Promise is required' })
    .max(500, { message: 'Promise must be less than 500 characters' }),
});

export const messageSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: 'Name is required' })
    .max(100, { message: 'Name must be less than 100 characters' }),
  message: z
    .string()
    .trim()
    .min(1, { message: 'Message is required' })
    .max(500, { message: 'Message must be less than 500 characters' }),
});

export type PromiseInput = z.infer<typeof promiseSchema>;
export type MessageInput = z.infer<typeof messageSchema>;
