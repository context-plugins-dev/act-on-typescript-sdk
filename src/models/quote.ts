import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An optional attribute to specify how text strings are identified. (QUOTE is for "double quote".
 * SIMPLE_QUOTE is a 'single quote'.)
 */
export const Quote = {
  Quote: "QUOTE",
  SimpleQuote: "SIMPLE_QUOTE",
} as const;
export type Quote = (typeof Quote)[keyof typeof Quote] | (string & {});

export const quoteSchema: EnumSchema<Quote> = s.enumOf<Quote>(Quote);
