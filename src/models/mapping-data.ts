import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MappingData = {
  csvColumn?: string;
  actonColumn?: string;
  /** @default true */
  overwriteExistingValue?: boolean;
  dataFormat?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mappingDataSchema: Schema<MappingData> = s.object<MappingData>(
  {
    csvColumn: s.optional(s.string()),
    actonColumn: s.optional(s.string()),
    overwriteExistingValue: s.defaulted(s.boolean(), true),
    dataFormat: s.optional(s.unknown()),
  },
  { additionalProperties: s.json() },
);
