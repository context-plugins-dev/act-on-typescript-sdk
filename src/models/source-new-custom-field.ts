import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SourceNewCustomField = {
  /** @default 0 */
  fieldId?: number;
  /** @default 0 */
  columnIndex?: number;
  name?: string;
  type?: string;
  standardFieldMapping?: unknown;
  /** @default true */
  required?: boolean;
  /** @default true */
  readonly?: boolean;
  /** @default true */
  hidden?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceNewCustomFieldSchema: Schema<SourceNewCustomField> = s.object<SourceNewCustomField>(
  {
    fieldId: s.defaulted(s.int(), 0),
    columnIndex: s.defaulted(s.int(), 0),
    name: s.optional(s.string()),
    type: s.optional(s.string()),
    standardFieldMapping: s.optional(s.unknown()),
    required: s.defaulted(s.boolean(), true),
    readonly: s.defaulted(s.boolean(), true),
    hidden: s.defaulted(s.boolean(), true),
  },
  { additionalProperties: s.json() },
);
