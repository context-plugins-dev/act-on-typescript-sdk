import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  joinStrategyDtoDataQueryRequestDtoSchema,
  type JoinStrategyDtoDataQueryRequestDto,
} from "./join-strategy-dto-data-query-request-dto.js";
import {
  paginationDtoDataQueryRequestDtoSchema,
  type PaginationDtoDataQueryRequestDto,
} from "./pagination-dto-data-query-request-dto.js";
import { sortFieldDtoSchema, type SortFieldDto } from "./sort-field-dto.js";

/** The data query specification */
export type DataQueryRequestDto = {
  /** Locator of the other data source to join with. */
  otherObject?: string;
  /**
   * Optional locator (id, name) of the other data source dataset (if Custom Object) to join with.
   */
  otherDataset?: string;
  /**
   * List of fields to select. Must be prefixed with 'aoc.' for Act-On Contacts fields or 'co.' for
   * custom object fields. Use 'aoc.*' or 'co.*' to select all fields from respective source.
   */
  selectFields?: string[];
  /**
   * Page number (0-based). DEPRECATED: Use pagination object instead.
   *
   * @deprecated
   */
  page?: number;
  /**
   * Number of items per page. DEPRECATED: Use pagination object instead.
   *
   * @deprecated
   */
  size?: number;
  /** Pagination information supporting both offset and cursor-based pagination */
  pagination?: PaginationDtoDataQueryRequestDto;
  /**
   * Sort by field. Reference Act-On Contacts fields by the prefix `aoc.` if they overlap with
   * custom object fields. DEPRECATED: Use sortFields instead for multiple field sorting.
   *
   * @deprecated
   */
  sortBy?: string;
  /**
   * Sort direction. Either `asc` or `desc`. If anything else no sorting will be applied.
   * DEPRECATED: Use sortFields instead for multiple field sorting.
   *
   * @deprecated
   */
  sortByDirection?: string;
  /**
   * List of fields to sort by with their directions. Takes precedence over sortBy/sortByDirection.
   * Each field must be prefixed with 'aoc.' for Act-On Contacts fields or 'co.' for custom object
   * fields.
   */
  sortFields?: SortFieldDto[];
  /** Filter expression. */
  filterExpression?: string;
  /** Join strategy. */
  joinStrategy?: JoinStrategyDtoDataQueryRequestDto;
  /** Search term. */
  searchTerm?: string;
  /**
   * Override timezone for all DATETIME fields in the query. Must be a valid timezone identifier
   * (e.g., 'US/Eastern', 'Europe/London', 'UTC'). If specified, this overrides both account-level
   * and field-level timezone settings.
   */
  datetimeFieldsTimezone?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataQueryRequestDtoProperties: s.Shape<DataQueryRequestDto> = {
  otherObject: s.optional(s.string()),
  otherDataset: s.optional(s.string()),
  selectFields: s.optional(s.array(s.string())),
  page: s.optional(s.int()),
  size: s.optional(s.int()),
  pagination: s.optional(s.lazy(() => paginationDtoDataQueryRequestDtoSchema)),
  sortBy: s.optional(s.string()),
  sortByDirection: s.optional(s.string()),
  sortFields: s.optional(s.array(s.lazy(() => sortFieldDtoSchema))),
  filterExpression: s.optional(s.string()),
  joinStrategy: s.optional(s.lazy(() => joinStrategyDtoDataQueryRequestDtoSchema)),
  searchTerm: s.optional(s.string()),
  datetimeFieldsTimezone: s.optional(s.string()),
};

export const dataQueryRequestDtoInternalSchema: Schema<DataQueryRequestDto> = s.object<DataQueryRequestDto>(
  dataQueryRequestDtoProperties,
  { additionalProperties: s.json() },
);

export const dataQueryRequestDtoSchema: Schema<DataQueryRequestDto> = s.lazySchema(() =>
  s.object<DataQueryRequestDto>(
    {
      ...dataQueryRequestDtoProperties,
      selectFields: s.optional(s.array(s.string()).check(s.minLength(0), s.maxLength(2000))),
      sortFields: s.optional(
        s.array(s.lazy(() => sortFieldDtoSchema)).check(s.minLength(0), s.maxLength(10)),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
