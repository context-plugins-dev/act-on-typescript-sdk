import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pageStrategySchema, type PageStrategy } from "./page-strategy.js";

/** Pagination information supporting both offset and cursor-based pagination */
export type PaginationDtoDataQueryRequestDto = {
  /** Page number (0-based) for offset-based pagination */
  page?: number;
  /** Number of items per page */
  size?: number;
  /** Token for cursor-based pagination. Use null or omit for the first page. */
  nextPageToken?: string;
  /** Pagination strategy to use. Defaults to OFFSET if not specified. */
  pageStrategy?: PageStrategy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paginationDtoDataQueryRequestDtoSchema: Schema<PaginationDtoDataQueryRequestDto> =
  s.object<PaginationDtoDataQueryRequestDto>(
    {
      page: s.optional(s.int()),
      size: s.optional(s.int()),
      nextPageToken: s.optional(s.string()),
      pageStrategy: s.optional(s.lazy(() => pageStrategySchema)),
    },
    { additionalProperties: s.json() },
  );
