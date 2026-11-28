import { z } from "zod";

export const libraryEntrySchema = z.object({
  status: z.enum(["want-to-read", "reading", "finished"]),

  rating: z
    .number()
    .min(1, "Minimum rating is 1.")
    .max(5, "Maximum rating is 5."),

  note: z.string().trim().max(500, "Note must be at most 500 characters."),
});

export type LibraryEntryFormData = z.infer<typeof libraryEntrySchema>;
