import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { Delimiter, delimiterSchema } from "./delimiter.js";
import { mappingSchema, type Mapping } from "./mapping.js";
import { MergeStrategy, mergeStrategySchema } from "./merge-strategy.js";
import { Quote, quoteSchema } from "./quote.js";

export type UclV2ImportDefinitionRequest = {
  /** The Act-On account ID */
  accountId: string;
  /**
   * An optional attribute to specify CSV delimiter (acknowledging that if you use something other
   * than a comma, the file is no longer a CSV...)
   *
   * @default Delimiter.Comma
   */
  delimiter?: Delimiter;
  /** The name of the Import Definition */
  importDefinitionName: string;
  /** An optional list of segments for the imported records to join */
  importSegmentIds?: string[];
  /** Field mappings for the import */
  mappings: Mapping[];
  /** The merge strategy to use for the import @default MergeStrategy.Email */
  mergeStrategy?: MergeStrategy;
  /** Required value for EXTERNAL_ID mergeStrategy */
  objectType?: string;
  /**
   * An optional attribute to specify how text strings are identified. (QUOTE is for "double quote".
   * SIMPLE_QUOTE is a 'single quote'.)
   *
   * @default Quote.Quote
   */
  quote?: Quote;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uclV2ImportDefinitionRequestSchema: Schema<UclV2ImportDefinitionRequest> =
  s.object<UclV2ImportDefinitionRequest>(
    {
      accountId: s.string(),
      delimiter: s.defaulted(delimiterSchema, Delimiter.Comma),
      importDefinitionName: s.string(),
      importSegmentIds: s.optional(s.array(s.string())),
      mappings: s.array(s.lazy(() => mappingSchema)),
      mergeStrategy: s.defaulted(mergeStrategySchema, MergeStrategy.Email),
      objectType: s.optional(s.string()),
      quote: s.defaulted(quoteSchema, Quote.Quote),
    },
    { additionalProperties: s.json() },
  );
