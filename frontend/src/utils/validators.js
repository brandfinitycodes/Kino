import { z } from 'zod';

export const plainNameSchema = z
  .string()
  .trim()
  .min(2, 'Name must be at least 2 characters')
  .max(60, 'Name cannot exceed 60 characters')
  .regex(/^[A-Za-z\s]+$/, 'Only letters and spaces are allowed in name (no links or special characters)');

export const brandNameSchema = z
  .string()
  .trim()
  .min(2, 'Brand name must be at least 2 characters')
  .max(80, 'Brand name cannot exceed 80 characters')
  .refine(
    (v) => !/(https?:\/\/|www\.|instagram\.com|@|\/)/i.test(v),
    'Brand name cannot contain links, URLs, or @ handles'
  );

export const emailSchema = z.string().trim().email('Please provide a valid email address');

export const phoneSchema = z
  .string()
  .trim()
  .refine((v) => {
    const digits = v.replace(/\D/g, '');
    return digits.length >= 7 && digits.length <= 15;
  }, 'Please enter a valid phone number (7–15 digits)');

export const instagramUrlSchema = z
  .string()
  .trim()
  .url('Please enter a valid Instagram profile link')
  .refine(
    (v) => /instagram\.com\/[A-Za-z0-9_.]+/i.test(v),
    'Please enter a valid Instagram profile link (e.g. https://instagram.com/username)'
  );

export const aadhaarSchema = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s-]/g, ''))
  .refine((v) => /^\d{12}$/.test(v), 'Please enter a valid 12-digit Aadhaar number');

export const getZodErrorMessage = (error) => {
  if (error?.issues?.length) return error.issues[0].message;
  return 'Invalid input';
};
