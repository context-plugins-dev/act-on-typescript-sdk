import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mapping1Schema, type Mapping1 } from "./mapping1.js";

export type Data1 = {
  accountId?: string;
  /** @default 0 */
  importDefinitionId?: number;
  importDefinitionName?: string;
  mergeStrategy?: string;
  objectType?: string;
  mappings?: Mapping1[];
  importSegmentIds?: Record<string, unknown>;
  delimiter?: string;
  quote?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const data1Schema: Schema<Data1> = s.object<Data1>(
  {
    accountId: s.optional(s.string()),
    importDefinitionId: s.defaulted(s.int(), 0),
    importDefinitionName: s.optional(s.string()),
    mergeStrategy: s.optional(s.string()),
    objectType: s.optional(s.string()),
    mappings: s.optional(s.array(s.lazy(() => mapping1Schema))),
    importSegmentIds: s.optional(s.record(s.string(), s.unknown())),
    delimiter: s.optional(s.string()),
    quote: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
