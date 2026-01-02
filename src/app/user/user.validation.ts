import { z } from "zod";
import { FileValidator } from "../../global/globalValidator";

const bodySchema = z
  .object({
    name: z.string(),
    email: z.email(),
    password: z.string(),
    avatar: FileValidator.optional(),
  })
  .strict();

export const userCreateZodSchema = z.object({
  body: bodySchema,
});

export const userUpdateZodSchema = z.object({
  body: bodySchema.partial(),
});
