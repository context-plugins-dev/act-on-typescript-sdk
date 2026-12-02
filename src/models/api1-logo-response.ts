import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resultActOnApi1LogoApiSchema, type ResultActOnApi1LogoApi } from "./result-act-on-api1-logo-api.js";

export type Api1LogoResponse = {
  /** @default 0 */
  offset?: number;
  /** @default 0 */
  count?: number;
  /** @default 0 */
  totalCount?: number;
  result?: ResultActOnApi1LogoApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1LogoResponseSchema: Schema<Api1LogoResponse> = s.object<Api1LogoResponse>(
  {
    offset: s.defaulted(s.int(), 0),
    count: s.defaulted(s.int(), 0),
    totalCount: s.defaulted(s.int(), 0),
    result: s.optional(s.array(s.lazy(() => resultActOnApi1LogoApiSchema))),
  },
  { additionalProperties: s.json() },
);
