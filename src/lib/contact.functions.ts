import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact.schema";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { name, email, subject, message, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ id, name, email, subject, message });
    if (error) {
      console.error("contact submission not stored", error.code, error.message);
      return { ok: false as const };
    }
    if (trap) return { ok: true as const }; // a bot: stored, not emailed
    try {
      const { notifyOwner } = await import("@lovable.dev/email-js");
      const result = await notifyOwner(
        {
          subject: `Portfolio message: ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
          replyTo: email,
        },
        { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
      );
      console.log("owner notification", JSON.stringify(result));
    } catch (e) {
      // The message is already stored, so a failed notification is not a failed send.
      console.error("owner notification failed", e instanceof Error ? e.message : e);
    }
    return { ok: true as const };
  });
