import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const UpsertContactPolicy = {
  OldestContact: "OLDEST_CONTACT",
  NewestContact: "NEWEST_CONTACT",
  AddNewContact: "ADD_NEW_CONTACT",
  AllContacts: "ALL_CONTACTS",
  SkipExistingContact: "SKIP_EXISTING_CONTACT",
  SkipNewContact: "SKIP_NEW_CONTACT",
} as const;
export type UpsertContactPolicy =
  | (typeof UpsertContactPolicy)[keyof typeof UpsertContactPolicy]
  | (string & {});

export const upsertContactPolicySchema: EnumSchema<UpsertContactPolicy> =
  s.enumOf<UpsertContactPolicy>(UpsertContactPolicy);
