import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { baseSelectorSchema, type BaseSelector } from "./base-selector.js";
import { duplicatesSchema, type Duplicates } from "./duplicates.js";
import { otherSelectorSchema, type OtherSelector } from "./other-selector.js";

/** Join strategy. */
export type JoinStrategyDtoDataQueryRequestDto = {
  /**
   * When set to true, other parameters are ignored and the defaults are used based on the
   * relationship type of the custom object. Defaults to false
   */
  useDefaults?: boolean;
  /** Enable or disable join with other data. Defaults to true */
  joinEnabled?: boolean;
  /** If true, only matching records will be joined. Defaults to false */
  onlyMatching?: boolean;
  /**
   * Strategy for handling duplicates. If not provided, defaults to 'noJoinFieldsDuplicates for
   * Custom Objects with 'one-to-one' relationship and 'noActOnContactsJoinFieldsDuplicates' for
   * 'one-to-many' relationship
   */
  duplicates?: Duplicates;
  /** Field name to order joined data by. If not provided, defaults to 'updatedDate' */
  otherOrderByField?: string;
  /**
   * Selection strategy for joined data when duplicates exist. If not provided, defaults to 'last'
   */
  otherSelector?: OtherSelector;
  /** Field name to order base data by. If not provided, defaults to 'sys.createdAt' */
  baseOrderByField?: string;
  /**
   * Selection strategy for the base data when duplicates exist. If not provided, defaults to 'last'
   */
  baseSelector?: BaseSelector;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const joinStrategyDtoDataQueryRequestDtoSchema: Schema<JoinStrategyDtoDataQueryRequestDto> =
  s.object<JoinStrategyDtoDataQueryRequestDto>(
    {
      useDefaults: s.optional(s.boolean()),
      joinEnabled: s.optional(s.boolean()),
      onlyMatching: s.optional(s.boolean()),
      duplicates: s.optional(s.lazy(() => duplicatesSchema)),
      otherOrderByField: s.optional(s.string()),
      otherSelector: s.optional(s.lazy(() => otherSelectorSchema)),
      baseOrderByField: s.optional(s.string()),
      baseSelector: s.optional(s.lazy(() => baseSelectorSchema)),
    },
    { additionalProperties: s.json() },
  );
