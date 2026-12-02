import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  expressionEvaluationTypeSchema,
  type ExpressionEvaluationType,
} from "./expression-evaluation-type.js";
import { expressionSchema, type Expression } from "./expression.js";

export type Filter = {
  type: string;
  expressionEvaluationType: ExpressionEvaluationType;
  /** @default "NULL" */
  customBooleanExpression?: string;
  expressions?: Expression[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterSchema: Schema<Filter> = s.object<Filter>(
  {
    type: s.string(),
    expressionEvaluationType: expressionEvaluationTypeSchema,
    customBooleanExpression: s.defaulted(s.string(), "NULL"),
    expressions: s.optional(s.array(s.lazy(() => expressionSchema))),
  },
  { additionalProperties: s.json() },
);
