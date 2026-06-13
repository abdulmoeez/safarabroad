import { createServerFn } from "@tanstack/react-start";

import { contactFormSchema } from "../contact-schema";
import { sendContactEmail } from "../email.server";

export const submitContactForm = createServerFn({ method: "POST" })
  .inputValidator(contactFormSchema)
  .handler(async ({ data }) => {
    await sendContactEmail(data);
    return { ok: true as const };
  });
