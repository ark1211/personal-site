import { z } from "zod";

export const ItemSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  createdAt: z.date().optional(),
});

export type Item = z.infer<typeof ItemSchema>;
