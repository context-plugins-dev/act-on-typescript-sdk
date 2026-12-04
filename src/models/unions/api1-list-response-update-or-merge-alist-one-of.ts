import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { inputFileMissingSchema, type InputFileMissing } from "../input-file-missing.js";
import { invalidListInMergespecSchema, type InvalidListInMergespec } from "../invalid-list-in-mergespec.js";
import { invalidListInParameterSchema, type InvalidListInParameter } from "../invalid-list-in-parameter.js";
import { missingColumnSchema, type MissingColumn } from "../missing-column.js";

export type Api1ListResponseUpdateOrMergeAListOneOf =
  | InvalidListInParameter
  | InvalidListInMergespec
  | MissingColumn
  | InputFileMissing;

export const api1ListResponseUpdateOrMergeAListOneOfSchema: Schema<Api1ListResponseUpdateOrMergeAListOneOf> =
  s.of<Api1ListResponseUpdateOrMergeAListOneOf>(
    s.union([
      s.lazy(() => invalidListInParameterSchema),
      s.lazy(() => invalidListInMergespecSchema),
      s.lazy(() => missingColumnSchema),
      s.lazy(() => inputFileMissingSchema),
    ]),
  );
