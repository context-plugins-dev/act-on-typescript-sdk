import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { newCustomFieldSchema, type NewCustomField } from "../new-custom-field.js";
import { newStandardFieldSchema, type NewStandardField } from "../new-standard-field.js";

export type UclV2SchemaFieldResponse = NewStandardField | NewCustomField;

export const uclV2SchemaFieldResponseSchema: Schema<UclV2SchemaFieldResponse> =
  s.of<UclV2SchemaFieldResponse>(
    s.union([s.lazy(() => newStandardFieldSchema), s.lazy(() => newCustomFieldSchema)]),
  );
