import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Result = {
  source?: string;
  /** @default 0 */
  submits?: number;
  /** @default 0 */
  unique?: number;
  /** @default 0 */
  views?: number;
  /** @default 0 */
  percent?: number;
  nonSubmitters?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resultSchema: Schema<Result> = s.object<Result>(
  {
    source: s.optional(s.string()),
    submits: s.defaulted(s.int(), 0),
    unique: s.defaulted(s.int(), 0),
    views: s.defaulted(s.int(), 0),
    percent: s.defaulted(s.int(), 0),
    nonSubmitters: s.optional(s.string()),
    _keysMap: {
      nonSubmitters: "non_submitters",
    },
  },
  { additionalProperties: s.json() },
);
