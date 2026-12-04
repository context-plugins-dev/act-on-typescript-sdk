import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeExpression = {
  Profile: "profile",
  System: "system",
} as const;
export type TypeExpression = (typeof TypeExpression)[keyof typeof TypeExpression] | (string & {});

export const typeExpressionSchema: EnumSchema<TypeExpression> = s.enumOf<TypeExpression>(TypeExpression);
