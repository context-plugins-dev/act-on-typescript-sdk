import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1Medialink400ErrorAddAMediaLink = {
  /** @default 0 */
  errorCode?: number;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1Medialink400ErrorAddAMediaLinkSchema: Schema<Api1Medialink400ErrorAddAMediaLink> =
  s.object<Api1Medialink400ErrorAddAMediaLink>(
    {
      errorCode: s.defaulted(s.int(), 0),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
