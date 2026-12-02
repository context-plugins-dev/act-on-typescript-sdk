import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionSchema, type Condition } from "./condition.js";
import { type3Schema, type Type3 } from "./type3.js";

export type Expression = {
  type?: Type3;
  id?: string;
  field?: string;
  condition?: Condition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const expressionSchema: Schema<Expression> = s.object<Expression>(
  {
    type: s.optional(s.lazy(() => type3Schema)),
    id: s.optional(s.string()),
    field: s.optional(s.string()),
    condition: s.optional(s.lazy(() => conditionSchema)),
  },
  { additionalProperties: s.json() },
);
