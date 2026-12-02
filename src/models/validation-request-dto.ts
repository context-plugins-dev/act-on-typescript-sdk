import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The validation request details */
export type ValidationRequestDto = {
  /** The file to validate. */
  file: Uint8Array;
  /** The type of file being ingested. Either csv or json. Default is csv. */
  fileType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationRequestDtoSchema: Schema<ValidationRequestDto> = s.object<ValidationRequestDto>(
  {
    file: s.bytes(),
    fileType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
