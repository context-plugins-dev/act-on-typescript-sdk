import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1SubscriptionSetcategoriesRequest = {
  /** Specify the email address */
  email?: string;
  /** Specify the second category name */
  category?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1SubscriptionSetcategoriesRequestSchema: Schema<Api1SubscriptionSetcategoriesRequest> =
  s.object<Api1SubscriptionSetcategoriesRequest>(
    {
      email: s.optional(s.string()),
      category: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
