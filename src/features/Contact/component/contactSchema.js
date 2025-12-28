// contactSchema.js
import { z } from "zod";
export const getContactSchema = (t) => {
  return z.object({
    name: z.string({ required_error: t("Name is required") })
      .min(1, { message: t("Name is required") }),
    email: z.string({ required_error: t("Email is required") })
      .min(1, { message: t("Email is required") })
      .email({ message: t("Invalid email address") }),
    message: z.string({ required_error: t("Message is required") })
      .min(1, { message: t("Message is required") }),
  });
};