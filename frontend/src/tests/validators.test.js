import { describe, it, expect } from 'vitest';
import { plainNameSchema, brandNameSchema, instagramUrlSchema, aadhaarSchema, phoneSchema } from '../utils/validators';

describe('Zod shared validators', () => {
  it('allows plain character names and rejects Instagram links or special characters', () => {
    expect(plainNameSchema.safeParse('Aarav Sharma').success).toBe(true);
    expect(plainNameSchema.safeParse('https://instagram.com/aarav').success).toBe(false);
    expect(plainNameSchema.safeParse('@aarav_creator').success).toBe(false);
    expect(plainNameSchema.safeParse('Aarav123!').success).toBe(false);
  });

  it('blocks URLs in brand names while allowing normal company names', () => {
    expect(brandNameSchema.safeParse('Studio 24 & Co').success).toBe(true);
    expect(brandNameSchema.safeParse('https://instagram.com/brand').success).toBe(false);
  });

  it('validates Instagram links, 12-digit Aadhaar, and 7-15 digit phone numbers', () => {
    expect(instagramUrlSchema.safeParse('https://instagram.com/growfox').success).toBe(true);
    expect(instagramUrlSchema.safeParse('just_a_name').success).toBe(false);

    expect(aadhaarSchema.safeParse('1234 5678 9012').success).toBe(true);
    expect(aadhaarSchema.safeParse('12345').success).toBe(false);

    expect(phoneSchema.safeParse('+91 98765 43210').success).toBe(true);
    expect(phoneSchema.safeParse('123').success).toBe(false);
  });
});
