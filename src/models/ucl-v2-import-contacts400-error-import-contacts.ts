import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UclV2ImportContacts400ErrorImportContacts = {
  errors?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uclV2ImportContacts400ErrorImportContactsSchema: Schema<UclV2ImportContacts400ErrorImportContacts> =
  s.object<UclV2ImportContacts400ErrorImportContacts>(
    {
      errors: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
