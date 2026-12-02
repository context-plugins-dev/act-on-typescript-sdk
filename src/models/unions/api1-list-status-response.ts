import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { jobPendingSchema, type JobPending } from "../job-pending.js";
import { jobRunningSchema, type JobRunning } from "../job-running.js";
import { successfulResponseSchema, type SuccessfulResponse } from "../successful-response.js";

export type Api1ListStatusResponse = SuccessfulResponse | JobRunning | JobPending;

export const api1ListStatusResponseSchema: Schema<Api1ListStatusResponse> = s.of<Api1ListStatusResponse>(
  s.union([
    s.lazy(() => successfulResponseSchema),
    s.lazy(() => jobRunningSchema),
    s.lazy(() => jobPendingSchema),
  ]),
);
