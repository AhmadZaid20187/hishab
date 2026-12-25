import { z } from "zod";
import { parseAmount } from "@/lib/format";
import { isValidMonth } from "@/lib/month";

// A MongoDB id sent by the browser
export const idSchema = (message) => z.string(message).regex(/^[a-f\d]{24}$/i, message);

// The amount text the user typed, turned into poisha
export const amountSchema = z.string("Enter an amount.").transform((text, context) => {
  const { value, error } = parseAmount(text);
  if (!error) return value;
  context.addIssue({ code: "custom", message: error });
  return z.NEVER;
});

export const monthSchema = z.string("Choose a month.").refine(isValidMonth, "Choose a valid month.");
