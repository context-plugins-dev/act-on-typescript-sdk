import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createSchemaRequestDtoSchema,
  type CreateSchemaRequestDto,
} from "../models/create-schema-request-dto.js";
import { fieldDefinitionDtoSchema, type FieldDefinitionDto } from "../models/field-definition-dto.js";
import { httpErrorResponseSchema, type HttpErrorResponse } from "../models/http-error-response.js";
import type { Servers } from "../servers.js";

/**
 * Custom Data Schema API
 */
export class CustomDataSchemaApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Adds fields to Custom Data schemas
   *
   * @returns Fields added successfully
   *
   * @throws {@link CustomDataSchemaApi.AddFieldsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addFields(
    request: CustomDataSchemaApi.AddFieldsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDataSchemaApi.AddFieldsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCustomObjectsServiceCustomDataDatasetApi(
          "/v1/{accountId}/schema/{objectId}/field",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "objectId", value: request.objectId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.array(s.lazy(() => fieldDefinitionDtoSchema)) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDataSchemaApi.AddFieldsError,
      },
      options,
    );
  }

  /**
   * Create a Custom Data schema
   *
   * @returns Successful response
   *
   * @throws {@link CustomDataSchemaApi.CreateSchemaError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSchema(
    request: CustomDataSchemaApi.CreateSchemaRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDataSchemaApi.CreateSchemaError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCustomObjectsServiceCustomDataDatasetApi("/v1/{accountId}/schema"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "accountId", value: request.accountId, schema: s.string() }],
        query: [{ name: "dryRun", value: request.dryRun, schema: s.defaulted(s.boolean(), false) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createSchemaRequestDtoSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDataSchemaApi.CreateSchemaError,
      },
      options,
    );
  }

  /**
   * Deletes all Custom Data schemas
   *
   * @returns Retrieved.
   *
   * @throws {@link CustomDataSchemaApi.DeleteAllSchemasError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAllSchemas(
    request: CustomDataSchemaApi.DeleteAllSchemasRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDataSchemaApi.DeleteAllSchemasError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultCustomObjectsServiceCustomDataDatasetApi(
          "/v1/{accountId}/schema/all",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "accountId", value: request.accountId, schema: s.string() }],
        query: [{ name: "hard", value: request.hard, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDataSchemaApi.DeleteAllSchemasError,
      },
      options,
    );
  }

  /**
   * Deletes fields from Custom Data schemas
   *
   * @returns Fields deleted successfully
   *
   * @throws {@link CustomDataSchemaApi.DeleteFieldsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteFields(
    request: CustomDataSchemaApi.DeleteFieldsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDataSchemaApi.DeleteFieldsError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultCustomObjectsServiceCustomDataDatasetApi(
          "/v1/{accountId}/schema/{objectId}/field",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "objectId", value: request.objectId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.array(s.string()) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDataSchemaApi.DeleteFieldsError,
      },
      options,
    );
  }

  /**
   * Deletes one Custom Data schema
   *
   * @returns Retrieved.
   *
   * @throws {@link CustomDataSchemaApi.DeleteSchemaError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSchema(
    request: CustomDataSchemaApi.DeleteSchemaRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDataSchemaApi.DeleteSchemaError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultCustomObjectsServiceCustomDataDatasetApi(
          "/v1/{accountId}/schema/{objectId}",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "objectId", value: request.objectId, schema: s.string() },
        ],
        query: [{ name: "hard", value: request.hard, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDataSchemaApi.DeleteSchemaError,
      },
      options,
    );
  }

  /**
   * Returns all Custom Data schemas
   *
   * @remarks
   * Get all Custom Data schemas
   *
   * @returns Retrieved.
   *
   * @throws {@link CustomDataSchemaApi.GetAllSchemasError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAllSchemas(
    request: CustomDataSchemaApi.GetAllSchemasRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDataSchemaApi.GetAllSchemasError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCustomObjectsServiceCustomDataDatasetApi(
          "/v1/{accountId}/schema/all",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "accountId", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDataSchemaApi.GetAllSchemasError,
      },
      options,
    );
  }

  /**
   * Returns a Custom Data schema
   *
   * @remarks
   * Get a Custom Data schema
   *
   * @returns Retrieved.
   *
   * @throws {@link CustomDataSchemaApi.GetSchemaError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSchema(
    request: CustomDataSchemaApi.GetSchemaRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDataSchemaApi.GetSchemaError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCustomObjectsServiceCustomDataDatasetApi(
          "/v1/{accountId}/schema/{objectId}",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "objectId", value: request.objectId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDataSchemaApi.GetSchemaError,
      },
      options,
    );
  }

  /**
   * Updates Custom Data schema field properties
   *
   * @remarks
   * Updates a Custom Data schema fields basic properties
   *
   * @returns Fields updated successfully
   *
   * @throws {@link CustomDataSchemaApi.UpdateFieldsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateFields(
    request: CustomDataSchemaApi.UpdateFieldsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDataSchemaApi.UpdateFieldsError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultCustomObjectsServiceCustomDataDatasetApi(
          "/v1/{accountId}/schema/{objectId}/field",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "objectId", value: request.objectId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.array(s.lazy(() => fieldDefinitionDtoSchema)) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDataSchemaApi.UpdateFieldsError,
      },
      options,
    );
  }

  /**
   * Updates a Custom Data schema basic properties
   *
   * @returns Schema updated successfully
   *
   * @throws {@link CustomDataSchemaApi.UpdateSchemaError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSchema(
    request: CustomDataSchemaApi.UpdateSchemaRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDataSchemaApi.UpdateSchemaError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultCustomObjectsServiceCustomDataDatasetApi(
          "/v1/{accountId}/schema/{objectId}",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "objectId", value: request.objectId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createSchemaRequestDtoSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDataSchemaApi.UpdateSchemaError,
      },
      options,
    );
  }
}

export namespace CustomDataSchemaApi {
  export type AddFieldsRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The Custom Data schema Id for this request */
    objectId: string;
    body: FieldDefinitionDto[];
  };

  export class AddFieldsError extends ApiError {
    declare readonly payload:
      | Declared<"httpErrorResponse", HttpErrorResponse>
      | Declared<"httpErrorResponse2", HttpErrorResponse>
      | Declared<"error404", Record<string, unknown>>
      | Declared<"error415", Record<string, unknown>>
      | Declared<"httpErrorResponse3", HttpErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddFieldsError> = [
      { on: 400, kind: "httpErrorResponse", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 401, kind: "httpErrorResponse2", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 500, kind: "httpErrorResponse3", decode: { kind: "json", schema: httpErrorResponseSchema } },
    ];
  }

  export type CreateSchemaRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** When true, validates the request without creating the schema @default false */
    dryRun?: boolean;
    body: CreateSchemaRequestDto;
  };

  export class CreateSchemaError extends ApiError {
    declare readonly payload:
      | Declared<"httpErrorResponse", HttpErrorResponse>
      | Declared<"httpErrorResponse2", HttpErrorResponse>
      | Declared<"error403", Record<string, unknown>>
      | Declared<"error409", Record<string, unknown>>
      | Declared<"error415", Record<string, unknown>>
      | Declared<"httpErrorResponse3", HttpErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSchemaError> = [
      { on: 400, kind: "httpErrorResponse", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 401, kind: "httpErrorResponse2", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 403, kind: "error403", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 409, kind: "error409", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 500, kind: "httpErrorResponse3", decode: { kind: "json", schema: httpErrorResponseSchema } },
    ];
  }

  export type DeleteAllSchemasRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** Whether to perform a hard delete */
    hard?: boolean;
  };

  export class DeleteAllSchemasError extends ApiError {
    declare readonly payload:
      | Declared<"httpErrorResponse", HttpErrorResponse>
      | Declared<"httpErrorResponse2", HttpErrorResponse>
      | Declared<"error415", Record<string, unknown>>
      | Declared<"httpErrorResponse3", HttpErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAllSchemasError> = [
      { on: 400, kind: "httpErrorResponse", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 401, kind: "httpErrorResponse2", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 500, kind: "httpErrorResponse3", decode: { kind: "json", schema: httpErrorResponseSchema } },
    ];
  }

  export type DeleteFieldsRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The Custom Data schema Id for this request */
    objectId: string;
    body: string[];
  };

  export class DeleteFieldsError extends ApiError {
    declare readonly payload:
      | Declared<"httpErrorResponse", HttpErrorResponse>
      | Declared<"httpErrorResponse2", HttpErrorResponse>
      | Declared<"error404", Record<string, unknown>>
      | Declared<"error415", Record<string, unknown>>
      | Declared<"httpErrorResponse3", HttpErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFieldsError> = [
      { on: 400, kind: "httpErrorResponse", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 401, kind: "httpErrorResponse2", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 500, kind: "httpErrorResponse3", decode: { kind: "json", schema: httpErrorResponseSchema } },
    ];
  }

  export type DeleteSchemaRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The Custom Data schema Id to delete */
    objectId: string;
    /** Whether to perform a hard delete */
    hard?: boolean;
  };

  export class DeleteSchemaError extends ApiError {
    declare readonly payload:
      | Declared<"httpErrorResponse", HttpErrorResponse>
      | Declared<"httpErrorResponse2", HttpErrorResponse>
      | Declared<"error404", Record<string, unknown>>
      | Declared<"error415", Record<string, unknown>>
      | Declared<"httpErrorResponse3", HttpErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSchemaError> = [
      { on: 400, kind: "httpErrorResponse", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 401, kind: "httpErrorResponse2", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 500, kind: "httpErrorResponse3", decode: { kind: "json", schema: httpErrorResponseSchema } },
    ];
  }

  export type GetAllSchemasRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
  };

  export class GetAllSchemasError extends ApiError {
    declare readonly payload:
      | Declared<"httpErrorResponse", HttpErrorResponse>
      | Declared<"httpErrorResponse2", HttpErrorResponse>
      | Declared<"error415", Record<string, unknown>>
      | Declared<"httpErrorResponse3", HttpErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAllSchemasError> = [
      { on: 400, kind: "httpErrorResponse", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 401, kind: "httpErrorResponse2", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 500, kind: "httpErrorResponse3", decode: { kind: "json", schema: httpErrorResponseSchema } },
    ];
  }

  export type GetSchemaRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The Custom Data Schema Id for this request */
    objectId: string;
  };

  export class GetSchemaError extends ApiError {
    declare readonly payload:
      | Declared<"httpErrorResponse", HttpErrorResponse>
      | Declared<"httpErrorResponse2", HttpErrorResponse>
      | Declared<"error404", Record<string, unknown>>
      | Declared<"error415", Record<string, unknown>>
      | Declared<"httpErrorResponse3", HttpErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSchemaError> = [
      { on: 400, kind: "httpErrorResponse", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 401, kind: "httpErrorResponse2", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 500, kind: "httpErrorResponse3", decode: { kind: "json", schema: httpErrorResponseSchema } },
    ];
  }

  export type UpdateFieldsRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The Custom Data schema Id for this request */
    objectId: string;
    body: FieldDefinitionDto[];
  };

  export class UpdateFieldsError extends ApiError {
    declare readonly payload:
      | Declared<"httpErrorResponse", HttpErrorResponse>
      | Declared<"httpErrorResponse2", HttpErrorResponse>
      | Declared<"error404", Record<string, unknown>>
      | Declared<"httpErrorResponse3", HttpErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFieldsError> = [
      { on: 400, kind: "httpErrorResponse", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 401, kind: "httpErrorResponse2", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 500, kind: "httpErrorResponse3", decode: { kind: "json", schema: httpErrorResponseSchema } },
    ];
  }

  export type UpdateSchemaRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The Custom Data schema Id for this request */
    objectId: string;
    body: CreateSchemaRequestDto;
  };

  export class UpdateSchemaError extends ApiError {
    declare readonly payload:
      | Declared<"httpErrorResponse", HttpErrorResponse>
      | Declared<"httpErrorResponse2", HttpErrorResponse>
      | Declared<"error404", Record<string, unknown>>
      | Declared<"httpErrorResponse3", HttpErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSchemaError> = [
      { on: 400, kind: "httpErrorResponse", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 401, kind: "httpErrorResponse2", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 500, kind: "httpErrorResponse3", decode: { kind: "json", schema: httpErrorResponseSchema } },
    ];
  }
}
