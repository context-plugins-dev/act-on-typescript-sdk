import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1ListRecordResponseAddAContact = {
  status?: string;
  message?: string;
  id?: string;
  contactId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1ListRecordResponseAddAContactSchema: Schema<Api1ListRecordResponseAddAContact> =
  s.object<Api1ListRecordResponseAddAContact>(
    {
      status: s.optional(s.string()),
      message: s.optional(s.string()),
      id: s.optional(s.string()),
      contactId: s.optional(s.string()),
      _keysMap: {
        contactId: "contact_id",
      },
    },
    { additionalProperties: s.json() },
  );
