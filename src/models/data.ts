import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Data = {
  accountId?: string;
  importId?: string;
  /** @default 0 */
  importDefinitionId?: number;
  importStatus?: string;
  errorMessage?: Record<string, unknown>;
  /** @default 0 */
  submittedCount?: number;
  /** @default 0 */
  unsubmittedCount?: number;
  /** @default 0 */
  createdCount?: number;
  /** @default 0 */
  updatedCount?: number;
  /** @default 0 */
  failedCount?: number;
  /** @default 0 */
  rejectedCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSchema: Schema<Data> = s.object<Data>(
  {
    accountId: s.optional(s.string()),
    importId: s.optional(s.string()),
    importDefinitionId: s.defaulted(s.int(), 0),
    importStatus: s.optional(s.string()),
    errorMessage: s.optional(s.record(s.string(), s.unknown())),
    submittedCount: s.defaulted(s.int(), 0),
    unsubmittedCount: s.defaulted(s.int(), 0),
    createdCount: s.defaulted(s.int(), 0),
    updatedCount: s.defaulted(s.int(), 0),
    failedCount: s.defaulted(s.int(), 0),
    rejectedCount: s.defaulted(s.int(), 0),
  },
  { additionalProperties: s.json() },
);
