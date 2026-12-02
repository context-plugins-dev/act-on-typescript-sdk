import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1SubscriptionOptoutRequest = {
  /** Specify the email address */
  email?: string;
  /** Specify the category name */
  category?: string;
  /** Specify recorded subscription status. <p>("optin", "optout")</p> */
  action?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1SubscriptionOptoutRequestSchema: Schema<Api1SubscriptionOptoutRequest> =
  s.object<Api1SubscriptionOptoutRequest>(
    {
      email: s.optional(s.string()),
      category: s.optional(s.string()),
      action: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
