import { z } from "zod";
import { caseCategories } from "./content";

export const methods = ["حضوری در دفتر", "تلفنی", "آنلاین (واتساپ / تماس تصویری)"];
export const personal = z.object({
  name: z.string().trim().min(1).max(100),
  phone: z.string().trim().max(30).transform(value => value
    .replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) & 15))
    .replace(/[ ()-]/g, "").replace(/^(\+98|0098)/, "0"))
    .pipe(z.string().regex(/^0[1-9]\d{9}$/)),
  email: z.string().trim().max(254).pipe(z.union([z.literal(""), z.email()])).default(""),
});
export const consultation = personal.extend({
  category: z.enum([...caseCategories, "سایر موارد"]),
  description: z.string().trim().max(3000).default(""),
  method: z.enum(methods),
}).strict();
