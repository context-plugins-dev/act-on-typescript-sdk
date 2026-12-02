import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UclV2ImportDefinitionRequest1 = {
  /** The Act-On account ID */
  accountId: string;
  /** An optional attribute to specify CSV delimiter. @default "COMMA" */
  delimiter?: string;
  /** The id of the Import Definition */
  importDefinitionId?: number;
  /** The name of the Import Definition */
  importDefinitionName: string;
  /** An optional list of segments for the imported records to join */
  importSegmentIds?: string[];
  /** Field mappings for the import */
  mappings: Record<string, unknown>[];
  /** The merge strategy to use for the import @default "EMAIL" */
  mergeStrategy?: string;
  /** Required value for EXTERNAL_ID mergeStrategy */
  objectType?: string;
  /** An optional attribute to specify CSV delimiter. @default "QUOTE" */
  quote?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uclV2ImportDefinitionRequest1Schema: Schema<UclV2ImportDefinitionRequest1> =
  s.object<UclV2ImportDefinitionRequest1>(
    {
      accountId: s.string(),
      delimiter: s.defaulted(s.string(), "COMMA"),
      importDefinitionId: s.optional(s.int()),
      importDefinitionName: s.string(),
      importSegmentIds: s.optional(s.array(s.string())),
      mappings: s.array(s.record(s.string(), s.unknown())),
      mergeStrategy: s.defaulted(s.string(), "EMAIL"),
      objectType: s.optional(s.string()),
      quote: s.defaulted(s.string(), "QUOTE"),
    },
    { additionalProperties: s.json() },
  );
