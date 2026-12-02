import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1UserResponse = {
  email?: string;
  status?: string;
  privilegeResponses?: Record<string, unknown>[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1UserResponseSchema: Schema<Api1UserResponse> = s.object<Api1UserResponse>(
  {
    email: s.optional(s.string()),
    status: s.optional(s.string()),
    privilegeResponses: s.optional(s.array(s.record(s.string(), s.unknown()))),
  },
  { additionalProperties: s.json() },
);
