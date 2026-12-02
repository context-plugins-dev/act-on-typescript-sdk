import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceSchema, type Source } from "./source.js";

export type NewStandardField = {
  source?: Source;
  errorMessage?: Record<string, unknown>;
  /** @default 0 */
  statusCode?: number;
  objectId?: string;
  /** @default true */
  isSuccess?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const newStandardFieldSchema: Schema<NewStandardField> = s.object<NewStandardField>(
  {
    source: s.optional(s.lazy(() => sourceSchema)),
    errorMessage: s.optional(s.record(s.string(), s.unknown())),
    statusCode: s.defaulted(s.int(), 0),
    objectId: s.optional(s.string()),
    isSuccess: s.defaulted(s.boolean(), true),
  },
  { additionalProperties: s.json() },
);
