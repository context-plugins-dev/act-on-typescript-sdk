import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { standardFieldMappingSchema, type StandardFieldMapping } from "./standard-field-mapping.js";
import { typeSchema, type Type } from "./type.js";

export type UclV2SchemaFieldRequest = {
  /** The name of the column */
  name: string;
  /** The type of the column */
  type: Type;
  /** Include to select one of the standard contact fields */
  standardFieldMapping?: StandardFieldMapping;
  required?: boolean;
  hidden?: boolean;
  readonly?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uclV2SchemaFieldRequestSchema: Schema<UclV2SchemaFieldRequest> =
  s.object<UclV2SchemaFieldRequest>(
    {
      name: s.string(),
      type: typeSchema,
      standardFieldMapping: s.optional(s.lazy(() => standardFieldMappingSchema)),
      required: s.optional(s.boolean()),
      hidden: s.optional(s.boolean()),
      readonly: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
