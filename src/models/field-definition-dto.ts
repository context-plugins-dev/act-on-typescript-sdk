import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** A custom object field definition */
export type FieldDefinitionDto = {
  /** ID of the field */
  id?: string;
  /** Name of the field */
  name?: string;
  /** Data type of the field */
  type?: string;
  /** Description of the field */
  description?: string;
  /** Display name of the field */
  displayName?: string;
  /**
   * Field specific set of properties. Supported properties vary by field type: JSON: 'format'
   * (json|base64) ENUM: 'enumName' (string), 'enumValues' (string), 'enumValuesCaseSensitive'
   * (true|false) STRING_ARRAY: 'CSVSeparator' (comma, semicolon, pipe, or tab) DATE: 'format' (date
   * format pattern), 'formatHint' (hint string) DATETIME: 'format' (datetime format pattern),
   * 'formatHint' (hint string), 'timezone' (timezone identifier) CURRENCY: 'currencyCode' (ISO
   * currency code like USD, EUR, etc.)
   */
  properties?: Record<string, string>;
  /** Extra data */
  extraData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldDefinitionDtoSchema: Schema<FieldDefinitionDto> = s.object<FieldDefinitionDto>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    type: s.optional(s.string()),
    description: s.optional(s.string()),
    displayName: s.optional(s.string()),
    properties: s.optional(s.record(s.string(), s.string())),
    extraData: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
