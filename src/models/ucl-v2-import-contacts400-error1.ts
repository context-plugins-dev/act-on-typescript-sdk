import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UclV2ImportContacts400Error1 = {
  errors?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uclV2ImportContacts400Error1Schema: Schema<UclV2ImportContacts400Error1> =
  s.object<UclV2ImportContacts400Error1>(
    {
      errors: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
