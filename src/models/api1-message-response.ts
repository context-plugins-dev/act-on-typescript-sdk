import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { msgresultSchema, type Msgresult } from "./msgresult.js";

export type Api1MessageResponse = {
  /** @default 0 */
  count?: number;
  /** @default 0 */
  totalCount?: number;
  /** @default 0 */
  offset?: number;
  msgresult?: Msgresult[];
  /** @default 0 */
  id?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1MessageResponseSchema: Schema<Api1MessageResponse> = s.object<Api1MessageResponse>(
  {
    count: s.defaulted(s.int(), 0),
    totalCount: s.defaulted(s.int(), 0),
    offset: s.defaulted(s.int(), 0),
    msgresult: s.optional(s.array(s.lazy(() => msgresultSchema))),
    id: s.defaulted(s.int(), 0),
  },
  { additionalProperties: s.json() },
);
