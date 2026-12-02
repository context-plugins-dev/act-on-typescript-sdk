import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ExpressionEvaluationType = {
  And: "AND",
  Or: "OR",
  Custom: "CUSTOM",
} as const;
export type ExpressionEvaluationType =
  | (typeof ExpressionEvaluationType)[keyof typeof ExpressionEvaluationType]
  | (string & {});

export const expressionEvaluationTypeSchema: EnumSchema<ExpressionEvaluationType> =
  s.enumOf<ExpressionEvaluationType>(ExpressionEvaluationType);
