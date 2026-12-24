import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact.schema";

describe("contact form rules", () => {
  it("accepts a complete message", () => {
    const r = contactSchema.safeParse({
      name: "Asha Rao",
      email: "asha@example.com",
      subject: "Frontend role",
      message: "Hello Sangram, I would like to talk about a role.",
    });
    expect(r.success).toBe(true);
  });

  it("rejects an invalid email address", () => {
    const r = contactSchema.safeParse({ name: "Asha", email: "not-an-email", subject: "Hello", message: "Hello there, Sangram!" });
    expect(r.success).toBe(false);
  });

  it("rejects an empty message", () => {
    const r = contactSchema.safeParse({ name: "Asha", email: "asha@example.com", subject: "Hello", message: "   " });
    expect(r.success).toBe(false);
  });

  it("rejects a message without a subject", () => {
    const r = contactSchema.safeParse({
      name: "Asha",
      email: "asha@example.com",
      subject: "",
      message: "Hello there, Sangram!",
    });
    expect(r.success).toBe(false);
  });
});
