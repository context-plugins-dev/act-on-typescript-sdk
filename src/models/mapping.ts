import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Mapping = {
  /** Header value in the source file */
  csvColumn?: string;
  /** Target field name in Act-On */
  actonColumn?: string;
  /**
   * Should an existing value in Act-On be replaced, including with a NULL/Empty string from the
   * source file.
   */
  overwriteExistingValue?: boolean;
  /**
   * Leave blank or omit for most field types. Required for Date. Provide the format of the date
   * such as "yyyy-MM-dd" (Follow LDML patterns.)
   */
  dataFormat?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mappingSchema: Schema<Mapping> = s.object<Mapping>(
  {
    csvColumn: s.optional(s.string()),
    actonColumn: s.optional(s.string()),
    overwriteExistingValue: s.optional(s.boolean()),
    dataFormat: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
