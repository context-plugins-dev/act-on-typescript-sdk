import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failedListSchema, type FailedList } from "./failed-list.js";

export type Api1ListRecordResponseDeleteRecordsFromAListWithFailedListAsFailedListList = {
  /** @default 0 */
  successCount?: number;
  /** @default 0 */
  failCount?: number;
  failedList?: FailedList[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1ListRecordResponseDeleteRecordsFromAListWithFailedListAsFailedListListSchema: Schema<Api1ListRecordResponseDeleteRecordsFromAListWithFailedListAsFailedListList> =
  s.object<Api1ListRecordResponseDeleteRecordsFromAListWithFailedListAsFailedListList>(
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
