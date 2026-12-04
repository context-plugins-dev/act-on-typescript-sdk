import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1ListStatus400ErrorGetListUploadStatus = {
  /** @default 0 */
  errorCode?: number;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1ListStatus400ErrorGetListUploadStatusSchema: Schema<Api1ListStatus400ErrorGetListUploadStatus> =
  s.object<Api1ListStatus400ErrorGetListUploadStatus>(
    {
      errorCode: s.defaulted(s.int(), 0),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
