import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IngestMode = {
  Upsert: "UPSERT",
  Replace: "REPLACE",
  Delete: "DELETE",
  DeleteDataset: "DELETE_DATASET",
} as const;
export type IngestMode = (typeof IngestMode)[keyof typeof IngestMode] | (string & {});

export const ingestModeSchema: EnumSchema<IngestMode> = s.enumOf<IngestMode>(IngestMode);
