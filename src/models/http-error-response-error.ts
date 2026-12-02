import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type HttpErrorResponseError = {
  errorId?: string;
  requestUri?: string;
  errorMessage?: string;
  errorList?: string[];
  status?: Status;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpErrorResponseErrorSchema: Schema<HttpErrorResponseError> = s.object<HttpErrorResponseError>(
  {
    errorId: s.optional(s.string()),
    requestUri: s.optional(s.string()),
    errorMessage: s.optional(s.string()),
    errorList: s.optional(s.array(s.string())),
    status: s.optional(s.lazy(() => statusSchema)),
  },
  { additionalProperties: s.json() },
);
