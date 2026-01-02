import { z } from "zod";

export const FileValidator = z
  .object({
    uid: z.string().optional(),
    name: z.string().optional(),
    status: z.string().optional(),
    url: z.string().optional(),
    size: z.number().optional(),
    mimetype: z.string().optional(),
  })
  .optional();

export const NonEmptyQuerySchema = z.object({
  query: z
    .object({})
    .catchall(z.any()) // allow any key-value pair
    .refine((data) => Object.keys(data).length > 0, {
      message: "Query must not be empty",
    }),
});
