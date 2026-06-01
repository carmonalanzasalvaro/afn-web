import { z } from "zod";
import brandJson from "../../config/brand.json";

export const brandSchema = z.object({
  name: z.string(),
  tagline: z.string(),
  description: z.string().optional(),
  vibe: z.array(z.string()).optional(),
  colors: z.object({
    primary: z.string(),
    secondary: z.string(),
    accent: z.string(),
    background: z.string(),
    foreground: z.string(),
  }),
  fonts: z.object({
    heading: z.string(),
    body: z.string(),
  }),
  inspirationHints: z.array(z.string()).max(20).optional(),
  contact: z.object({
    mode: z.enum(["email", "webhook"]),
    endpoint: z.string(),
  }),
  social: z.object({
    twitter: z.string().optional(),
    linkedin: z.string().optional(),
    github: z.string().optional(),
    instagram: z.string().optional(),
  }).optional(),
  logos: z.array(z.object({
    name: z.string(),
    src: z.string(),
  })).optional(),
});

export type Brand = z.infer<typeof brandSchema>;

export function parseBrand(data: unknown): Brand {
  return brandSchema.parse(data);
}

export const brand = parseBrand(brandJson);