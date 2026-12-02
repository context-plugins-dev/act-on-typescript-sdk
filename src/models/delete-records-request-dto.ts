import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The record deletion details */
export type DeleteRecordsRequestDto = {
  /** One or more unique identifiers for the records to delete separated by comas */
  ids?: string;
  /** The first unique identifier for a range of records to delete */
  firstId?: string;
  /** The last unique identifier for a range of records to delete */
  lastId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRecordsRequestDtoSchema: Schema<DeleteRecordsRequestDto> =
  s.object<DeleteRecordsRequestDto>(
    {
      ids: s.optional(s.string()),
      firstId: s.optional(s.string()),
      lastId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
