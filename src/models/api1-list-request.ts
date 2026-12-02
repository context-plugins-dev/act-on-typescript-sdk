import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1ListRequest = {
  /** Specify list name */
  listname?: string;
  /** A JSON formatted object to describe the structure of the list that is being created. */
  uploadspecs?: string;
  file?: Uint8Array;
  /** Set field quote character.<p> ("NONE", "SINGLE_QUOTE", "DOUBLE_QUOTE")</p> */
  quotecharacter?: string;
  /** Set field separator character.<p> ("COMMA", "SEMICOLON" )</p> */
  fieldseparator?: string;
  /** Does the first row of the source data contain a heading?<p> ("Y","N")</p> */
  headings?: string;
  /**
   * Specify the folder name to store the list. Lists are stored in the default folder by default.
   */
  foldername?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1ListRequestSchema: Schema<Api1ListRequest> = s.object<Api1ListRequest>(
  {
    listname: s.optional(s.string()),
    uploadspecs: s.optional(s.string()),
    file: s.optional(s.bytes()),
    quotecharacter: s.optional(s.string()),
    fieldseparator: s.optional(s.string()),
    headings: s.optional(s.string()),
    foldername: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
