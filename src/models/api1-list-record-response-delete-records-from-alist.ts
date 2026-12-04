import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1ListRecordResponseDeleteRecordsFromAList = {
  /** @default 0 */
  successCount?: number;
  /** @default 0 */
  failCount?: number;
  failedList?: unknown[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1ListRecordResponseDeleteRecordsFromAListSchema: Schema<Api1ListRecordResponseDeleteRecordsFromAList> =
  s.object<Api1ListRecordResponseDeleteRecordsFromAList>(
    {
      successCount: s.defaulted(s.int(), 0),
      failCount: s.defaulted(s.int(), 0),
      failedList: s.optional(s.array(s.unknown())),
      _keysMap: {
        successCount: "success_count",
        failCount: "fail_count",
      },
    },
    { additionalProperties: s.json() },
  );
