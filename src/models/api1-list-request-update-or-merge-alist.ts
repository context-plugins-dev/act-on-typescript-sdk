import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1ListRequestUpdateOrMergeAList = {
  /** Set field quote character ("NONE", "SINGLE_QUOTE", "DOUBLE_QUOTE") */
  quotecharacter?: string;
  /** A JSON formatted object to describe the structure of the list that is being uploaded. */
  uploadspecs?: string;
  /** A JSON formatted object to describe the structure of how the list is merged. */
  mergespecs?: string;
  file?: Uint8Array;
  /** Does the first row of the source data contain a heading? ("Y","N") @default "Y" */
  headings?: string;
  /** Set field separator character ("COMMA", "SEMICOLON" ) */
  fieldseparator?: string;
  /**
   * Do you want values in the destination list to be overwritten by blanks if the source list is
   * blank for the corresponding column? ("Y", "N")
   *
   * @default "N"
   */
  putEmptyValues?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1ListRequestUpdateOrMergeAListSchema: Schema<Api1ListRequestUpdateOrMergeAList> =
  s.object<Api1ListRequestUpdateOrMergeAList>(
    {
      quotecharacter: s.optional(s.string()),
      uploadspecs: s.optional(s.string()),
      mergespecs: s.optional(s.string()),
      file: s.optional(s.bytes()),
      headings: s.defaulted(s.string(), "Y"),
      fieldseparator: s.optional(s.string()),
      putEmptyValues: s.defaulted(s.string(), "N"),
    },
    { additionalProperties: s.json() },
  );
