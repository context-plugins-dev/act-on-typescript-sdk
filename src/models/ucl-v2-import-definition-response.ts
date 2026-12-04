import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataUclV2ImportDefinitionResponseSchema,
  type DataUclV2ImportDefinitionResponse,
} from "./data-ucl-v2-import-definition-response.js";

export type UclV2ImportDefinitionResponse = {
  data?: DataUclV2ImportDefinitionResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uclV2ImportDefinitionResponseSchema: Schema<UclV2ImportDefinitionResponse> =
  s.object<UclV2ImportDefinitionResponse>(
    {
      data: s.optional(s.lazy(() => dataUclV2ImportDefinitionResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
