import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CreateContactMethod = {
  Email: "EMAIL",
  ExternalId: "EXTERNAL_ID",
} as const;
export type CreateContactMethod =
  | (typeof CreateContactMethod)[keyof typeof CreateContactMethod]
  | (string & {});

export const createContactMethodSchema: EnumSchema<CreateContactMethod> =
  s.enumOf<CreateContactMethod>(CreateContactMethod);
