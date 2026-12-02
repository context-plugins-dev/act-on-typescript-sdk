import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RelationshipDefinitionDto = {
  name?: string;
  description?: string;
  type?: string;
  fieldName?: string;
  fieldValue?: string;
  otherObject?: string;
  otherFieldName?: string;
  otherFieldValue?: string;
  properties?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationshipDefinitionDtoSchema: Schema<RelationshipDefinitionDto> =
  s.object<RelationshipDefinitionDto>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      type: s.optional(s.string()),
      fieldName: s.optional(s.string()),
      fieldValue: s.optional(s.string()),
      otherObject: s.optional(s.string()),
      otherFieldName: s.optional(s.string()),
      otherFieldValue: s.optional(s.string()),
      properties: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
