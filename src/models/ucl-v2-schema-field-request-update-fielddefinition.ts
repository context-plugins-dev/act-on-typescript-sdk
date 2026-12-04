import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type UclV2SchemaFieldRequestUpdateFielddefinition = {
  columnIndex?: number;
  fieldId?: number;
  hidden?: boolean;
  /** The name of the column */
  name: string;
  readonly?: boolean;
  required?: boolean;
  standardFieldMapping?: string;
  /** The type of the column */
  type: Type;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uclV2SchemaFieldRequestUpdateFielddefinitionSchema: Schema<UclV2SchemaFieldRequestUpdateFielddefinition> =
  s.object<UclV2SchemaFieldRequestUpdateFielddefinition>(
    {
      columnIndex: s.optional(s.int()),
      fieldId: s.optional(s.int()),
      hidden: s.optional(s.boolean()),
      name: s.string(),
      readonly: s.optional(s.boolean()),
      required: s.optional(s.boolean()),
      standardFieldMapping: s.optional(s.string()),
      type: typeSchema,
    },
    { additionalProperties: s.json() },
  );
