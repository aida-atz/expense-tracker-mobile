import { z } from "zod";

import { emailSchema } from "./common.schema";

export const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, {
        error: "Full name is required",
      })
      .pipe(
        z.string().min(2, {
          error: "Name must contain at least 2 characters",
        }),
      ),

    email: emailSchema,

    password: z
      .string()
      .min(1, {
        error: "Password is required",
      })
      .pipe(
        z.string().min(8, {
          error: "Password must contain at least 8 characters",
        }),
      ),

    confirmPassword: z.string().min(1, {
      error: "Please confirm your password",
    }),
  })
  .refine(
    (data) => !data.confirmPassword || data.password === data.confirmPassword,
    {
      error: "Passwords do not match",
      path: ["confirmPassword"],
    },
  );

export type RegisterFormValues = z.infer<typeof registerSchema>;
