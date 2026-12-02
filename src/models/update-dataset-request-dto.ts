import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The dataset update details */
export type UpdateDatasetRequestDto = {
  /** Name of the dataset */
  name?: string;
  /** Description of the dataset */
  description?: string;
  /** Whether to set the dataset as the default for the custom object */
  isDefault?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDatasetRequestDtoSchema: Schema<UpdateDatasetRequestDto> =
  s.object<UpdateDatasetRequestDto>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      isDefault: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
