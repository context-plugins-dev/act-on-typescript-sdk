import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { invalidTemplate400Schema, type InvalidTemplate400 } from "../invalid-template400.js";
import { suppressed400Schema, type Suppressed400 } from "../suppressed400.js";

export type EteV1EmailResponseEteRequest = InvalidTemplate400 | Suppressed400;

export const eteV1EmailResponseEteRequestSchema: Schema<EteV1EmailResponseEteRequest> =
  s.of<EteV1EmailResponseEteRequest>(
    s.union([s.lazy(() => invalidTemplate400Schema), s.lazy(() => suppressed400Schema)]),
  );
