import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1Media400ErrorUpdateMediaFile = {
  /** @default 0 */
  errorCode?: number;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1Media400ErrorUpdateMediaFileSchema: Schema<Api1Media400ErrorUpdateMediaFile> =
  s.object<Api1Media400ErrorUpdateMediaFile>(
    {
      errorCode: s.defaulted(s.int(), 0),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
