import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  dataQueryRequestDtoInternalSchema,
  type DataQueryRequestDto,
} from "../models/data-query-request-dto.js";
import { httpErrorResponseSchema, type HttpErrorResponse } from "../models/http-error-response.js";
import type { Servers } from "../servers.js";

/**
 * Custom Data Query API
 */
export class CustomDataQueryApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cache hydration preflight for query performance
   *
   * @remarks
   * Performs cache hydration to optimize subsequent query performance
   *
   * @returns Cache hydration completed successfully
   *
   * @throws {@link CustomDataQueryApi.CacheHydrationPreflightError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cacheHydrationPreflight(
    request: CustomDataQueryApi.CacheHydrationPreflightRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDataQueryApi.CacheHydrationPreflightError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCustomObjectsServiceCustomDataDatasetApi(
          "/v1/{accountId}/query/joinWithOtherPreflight",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "accountId", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDataQueryApi.CacheHydrationPreflightError,
      },
      options,
    );
  }

  /**
   * Internal query data from a custom object dataset
   *
   * @remarks
   * Performs an internal query on custom object data with a simple join with Account Object Context
   *
   * @returns Query executed successfully
   *
   * @throws {@link CustomDataQueryApi.InternalQueryDataError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  internalQueryData(
    request: CustomDataQueryApi.InternalQueryDataRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDataQueryApi.InternalQueryDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCustomObjectsServiceCustomDataDatasetApi(
          "/v1/{accountId}/query/{objectId}/{datasetId}/joinWithOtherInternal",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "objectId", value: request.objectId, schema: s.string() },
          { name: "datasetId", value: request.datasetId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: dataQueryRequestDtoInternalSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDataQueryApi.InternalQueryDataError,
      },
      options,
    );
  }

  /**
   * Query data from a Custom Data dataset
   *
   * @remarks
   * Performs a query on Custom Data dataset with a simple join with Account Object Context
   *
   * @returns Query executed successfully
   *
   * @throws {@link CustomDataQueryApi.QueryDataError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  queryData(
    request: CustomDataQueryApi.QueryDataRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDataQueryApi.QueryDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCustomObjectsServiceCustomDataDatasetApi(
          "/v1/{accountId}/query/{objectId}/{datasetId}/joinWithOther",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "objectId", value: request.objectId, schema: s.string() },
          { name: "datasetId", value: request.datasetId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: dataQueryRequestDtoInternalSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDataQueryApi.QueryDataError,
      },
      options,
    );
  }
}

export namespace CustomDataQueryApi {
  export type CacheHydrationPreflightRequest = {
    /** Account ID */
    accountId: string;
  };

  export class CacheHydrationPreflightError extends ApiError {
    declare readonly payload:
      | Declared<"httpErrorResponse", HttpErrorResponse>
      | Declared<"httpErrorResponse2", HttpErrorResponse>
      | Declared<"error403", Record<string, unknown>>
      | Declared<"httpErrorResponse3", HttpErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CacheHydrationPreflightError> = [
      { on: 400, kind: "httpErrorResponse", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 401, kind: "httpErrorResponse2", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 403, kind: "error403", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 500, kind: "httpErrorResponse3", decode: { kind: "json", schema: httpErrorResponseSchema } },
    ];
  }

  export type InternalQueryDataRequest = {
    /** Account ID */
    accountId: string;
    /** The Custom Object Schema Id for this request */
    objectId: string;
    /** The Custom Object Dataset Id for this request */
    datasetId: string;
    body: DataQueryRequestDto;
  };

  export class InternalQueryDataError extends ApiError {
    declare readonly payload:
      | Declared<"httpErrorResponse", HttpErrorResponse>
      | Declared<"httpErrorResponse2", HttpErrorResponse>
      | Declared<"error403", Record<string, unknown>>
      | Declared<"error404", Record<string, unknown>>
      | Declared<"httpErrorResponse3", HttpErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<InternalQueryDataError> = [
      { on: 400, kind: "httpErrorResponse", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 401, kind: "httpErrorResponse2", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 403, kind: "error403", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 500, kind: "httpErrorResponse3", decode: { kind: "json", schema: httpErrorResponseSchema } },
    ];
  }

  export type QueryDataRequest = {
    /** Account ID */
    accountId: string;
    /** The Custom Data Schema Id for this request */
    objectId: string;
    /** The Custom Data Dataset Id for this request */
    datasetId: string;
    body: DataQueryRequestDto;
  };

  export class QueryDataError extends ApiError {
    declare readonly payload:
      | Declared<"httpErrorResponse", HttpErrorResponse>
      | Declared<"httpErrorResponse2", HttpErrorResponse>
      | Declared<"error403", Record<string, unknown>>
      | Declared<"error404", Record<string, unknown>>
      | Declared<"httpErrorResponse3", HttpErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<QueryDataError> = [
      { on: 400, kind: "httpErrorResponse", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 401, kind: "httpErrorResponse2", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 403, kind: "error403", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 500, kind: "httpErrorResponse3", decode: { kind: "json", schema: httpErrorResponseSchema } },
    ];
  }
}
