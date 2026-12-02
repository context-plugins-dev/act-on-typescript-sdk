import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1CustomeventsRequest = {
  /** Specify a unique name for the custom event. */
  destination?: string;
  /** Set field separator character ("TAB", "COMMA", "SEMICOLON", "SPACE" ) */
  fieldseparator?: string;
  /** Set field quote character ("NONE", "SINGLE_QUOTE", "DOUBLE_QUOTE") */
  quotecharacter?: string;
  /** Does the first row of the source data contain a heading? ("Y","N") */
  firstrow?: string;
  /**
   * Set the event type of the custom event. ("CUSTOM_DOWNLOADED", "CUSTOM_REGISTERED",
   * "CUSTOM_ATTENDED", "CUSTOM_GENERAL", "CUSTOM_GENERAL1", "CUSTOM_GENERAL2", "CUSTOM_GENERAL3",
   * "CUSTOM_GENERAL4", "CUSTOM_GENERAL5")
   */
  customeventaction?: string;
  /** Column index (zero-based) for email in the source file. */
  emailcolidx?: string;
  /** Column index (zero-based) for the date for the custom event in the source file. */
  datecolidx?: string;
  /** Column index (zero-based) for the event title for the custom event in the source file. */
  titlecolidx?: string;
  /**
   * dateformat Examples: <p> SLASH FORMATS: MM/dd/yyyy (01/25/2023) dd/MM/yyyy (25/01/2023)
   * MM/dd/yy (01/25/2023) dd/MM/yy (01/25/23) yyyy/MM/dd (2023/01/25) </p> <p>DASH FORMATS:
   * MM-dd-yyyy (01-25-2023) dd-MM-yyyy (25-01-2023) MM-dd-yy (01-25-2023) dd-MM-yy (01-25-23)
   * yyyy-MM-dd (2023-01-25) </p> <p> TEXTUAL MONTH: dd MMM yyyy (25 Jan 2032) MMM dd yyyy (Jan 25
   * 2023) dd MMMM yyyy (25 Jaunuary 2023) EEE, dd MMM yyyy (Tue, 25 Jan 2023) EEEE, dd MMMM yyyy
   * (Tuesday, 25 January 2023) </p>
   */
  dateformat?: string;
  filename?: string;
  /** Column index (zero-based) for an optional note from the source file. */
  notecolidx?: string;
  /**
   * Set the number of new titles you expect to add from the source file. There's no need to count
   * existing titles already within the custom touch event
   */
  titlecount?: string;
  file?: Uint8Array;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1CustomeventsRequestSchema: Schema<Api1CustomeventsRequest> =
  s.object<Api1CustomeventsRequest>(
    {
      destination: s.optional(s.string()),
      fieldseparator: s.optional(s.string()),
      quotecharacter: s.optional(s.string()),
      firstrow: s.optional(s.string()),
      customeventaction: s.optional(s.string()),
      emailcolidx: s.optional(s.string()),
      datecolidx: s.optional(s.string()),
      titlecolidx: s.optional(s.string()),
      dateformat: s.optional(s.string()),
      filename: s.optional(s.string()),
      notecolidx: s.optional(s.string()),
      titlecount: s.optional(s.string()),
      file: s.optional(s.bytes()),
      _keysMap: {
        file: "File",
      },
    },
    { additionalProperties: s.json() },
  );
