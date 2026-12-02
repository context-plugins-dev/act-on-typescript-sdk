import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failedListSchema, type FailedList } from "./failed-list.js";

export type Api1ListRecordResponse3 = {
  /** @default 0 */
  successCount?: number;
  /** @default 0 */
  failCount?: number;
  failedList?: FailedList[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1ListRecordResponse3Schema: Schema<Api1ListRecordResponse3> =
  s.object<Api1ListRecordResponse3>(
    {
      successCount: s.defaulted(s.int(), 0),
      failCount: s.defaulted(s.int(), 0),
      failedList: s.optional(s.array(s.lazy(() => failedListSchema))),
      _keysMap: {
        successCount: "success_count",
        failCount: "fail_count",
      },
    },
    { additionalProperties: s.json() },
  );
