import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { source1Schema, type Source1 } from "./source1.js";

export type NewCustomField = {
  source?: Source1;
  errorMessage?: Record<string, unknown>;
  /** @default 0 */
  statusCode?: number;
  objectId?: string;
  /** @default true */
  isSuccess?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const newCustomFieldSchema: Schema<NewCustomField> = s.object<NewCustomField>(
  {
    source: s.optional(s.lazy(() => source1Schema)),
    errorMessage: s.optional(s.record(s.string(), s.unknown())),
    statusCode: s.defaulted(s.int(), 0),
    objectId: s.optional(s.string()),
    isSuccess: s.defaulted(s.boolean(), true),
  },
  { additionalProperties: s.json() },
);
