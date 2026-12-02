import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Details = {
  status?: string;
  listId?: string;
  /** @default 0 */
  appendCount?: number;
  /** @default 0 */
  updateCount?: number;
  /** @default 0 */
  failedCount?: number;
  /** @default 0 */
  rejectedCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detailsSchema: Schema<Details> = s.object<Details>(
  {
    status: s.optional(s.string()),
    listId: s.optional(s.string()),
    appendCount: s.defaulted(s.int(), 0),
    updateCount: s.defaulted(s.int(), 0),
    failedCount: s.defaulted(s.int(), 0),
    rejectedCount: s.defaulted(s.int(), 0),
  },
  { additionalProperties: s.json() },
);
