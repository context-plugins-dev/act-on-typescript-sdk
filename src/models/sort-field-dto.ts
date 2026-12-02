import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { Direction, directionSchema } from "./direction.js";

/** Sort field configuration */
export type SortFieldDto = {
  /**
   * Field name to sort by. Must be prefixed with 'aoc.' for Act-On Contacts fields or 'co.' for
   * custom object fields.
   */
  field: string;
  /** Sort direction @default Direction.Asc */
  direction?: Direction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sortFieldDtoSchema: Schema<SortFieldDto> = s.object<SortFieldDto>(
  {
    field: s.string(),
    direction: s.defaulted(directionSchema, Direction.Asc),
  },
  { additionalProperties: s.json() },
);
