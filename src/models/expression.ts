import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionSchema, type Condition } from "./condition.js";
import { typeExpressionSchema, type TypeExpression } from "./type-expression.js";

export type Expression = {
  type?: TypeExpression;
  id?: string;
  field?: string;
  condition?: Condition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const expressionSchema: Schema<Expression> = s.object<Expression>(
  {
    type: s.optional(s.lazy(() => typeExpressionSchema)),
    id: s.optional(s.string()),
    field: s.optional(s.string()),
    condition: s.optional(s.lazy(() => conditionSchema)),
  },
  { additionalProperties: s.json() },
);
