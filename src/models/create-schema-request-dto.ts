import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldDefinitionDtoSchema, type FieldDefinitionDto } from "./field-definition-dto.js";
import {
  relationshipDefinitionDtoSchema,
  type RelationshipDefinitionDto,
} from "./relationship-definition-dto.js";

/** The schema creation details */
export type CreateSchemaRequestDto = {
  /** Name of the custom object */
  name?: string;
  /** Description of the custom object */
  description?: string;
  /** Data type of the custom object */
  dataType?: string;
  /** List of fields in the custom object */
  fields?: FieldDefinitionDto[];
  /** List of required fields in the custom object */
  requiredFields?: string[];
  /** List of unique fields in the custom object */
  uniqueFieldSet?: string[];
  /** Field name that contains the event timestamp */
  eventTimestampField?: string;
  /** Field name that contains the primary email */
  primaryEmailField?: string;
  /** Field name that contains the external id */
  externalIdField?: string;
  /** Field name that contains the object type */
  objectTypeField?: string;
  /** List of relationships of the custom object */
  relationships?: RelationshipDefinitionDto[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSchemaRequestDtoSchema: Schema<CreateSchemaRequestDto> = s.object<CreateSchemaRequestDto>(
  {
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    dataType: s.optional(s.string()),
    fields: s.optional(s.array(s.lazy(() => fieldDefinitionDtoSchema))),
    requiredFields: s.optional(s.array(s.string())),
    uniqueFieldSet: s.optional(s.array(s.string())),
    eventTimestampField: s.optional(s.string()),
    primaryEmailField: s.optional(s.string()),
    externalIdField: s.optional(s.string()),
    objectTypeField: s.optional(s.string()),
    relationships: s.optional(s.array(s.lazy(() => relationshipDefinitionDtoSchema))),
  },
  { additionalProperties: s.json() },
);
