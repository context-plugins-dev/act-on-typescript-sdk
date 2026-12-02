import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1ListResponse = {
  listId?: string;
  /** @default 0 */
  offset?: number;
  /** @default 0 */
  count?: number;
  /** @default 0 */
  totalCount?: number;
  /** @default 0 */
  emailColumn?: number;
  headers?: string[];
  data?: string[][];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1ListResponseSchema: Schema<Api1ListResponse> = s.object<Api1ListResponse>(
  {
    listId: s.optional(s.string()),
    offset: s.defaulted(s.int(), 0),
    count: s.defaulted(s.int(), 0),
    totalCount: s.defaulted(s.int(), 0),
    emailColumn: s.defaulted(s.int(), 0),
    headers: s.optional(s.array(s.string())),
    data: s.optional(s.array(s.array(s.string()))),
  },
  { additionalProperties: s.json() },
);
