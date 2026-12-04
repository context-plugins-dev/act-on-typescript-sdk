import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mappingDataSchema, type MappingData } from "./mapping-data.js";

export type DataUclV2ImportDefinitionResponse = {
  accountId?: string;
  /** @default 0 */
  importDefinitionId?: number;
  importDefinitionName?: string;
  mergeStrategy?: string;
  objectType?: string;
  mappings?: MappingData[];
  importSegmentIds?: unknown;
  delimiter?: string;
  quote?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataUclV2ImportDefinitionResponseSchema: Schema<DataUclV2ImportDefinitionResponse> =
  s.object<DataUclV2ImportDefinitionResponse>(
    {
      accountId: s.optional(s.string()),
      importDefinitionId: s.defaulted(s.int(), 0),
      importDefinitionName: s.optional(s.string()),
      mergeStrategy: s.optional(s.string()),
      objectType: s.optional(s.string()),
      mappings: s.optional(s.array(s.lazy(() => mappingDataSchema))),
      importSegmentIds: s.optional(s.unknown()),
      delimiter: s.optional(s.string()),
      quote: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
