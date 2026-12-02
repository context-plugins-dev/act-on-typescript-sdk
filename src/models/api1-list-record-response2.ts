import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1ListRecordResponse2 = {
  /** @default 0 */
  successCount?: number;
  /** @default 0 */
  failCount?: number;
  failedList?: Record<string, unknown>[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1ListRecordResponse2Schema: Schema<Api1ListRecordResponse2> =
  s.object<Api1ListRecordResponse2>(
    {
      successCount: s.defaulted(s.int(), 0),
      failCount: s.defaulted(s.int(), 0),
      failedList: s.optional(s.array(s.record(s.string(), s.unknown()))),
      _keysMap: {
        successCount: "success_count",
        failCount: "fail_count",
      },
    },
    { additionalProperties: s.json() },
  );
