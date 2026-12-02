import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { FileInput } from "../core/binary.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createDatasetRequestDtoSchema,
  type CreateDatasetRequestDto,
} from "../models/create-dataset-request-dto.js";
import {
  deleteRecordsRequestDtoSchema,
  type DeleteRecordsRequestDto,
} from "../models/delete-records-request-dto.js";
import { httpErrorResponseSchema, type HttpErrorResponse } from "../models/http-error-response.js";
import { IngestMode, ingestModeSchema } from "../models/ingest-mode.js";
import {
  updateDatasetRequestDtoSchema,
  type UpdateDatasetRequestDto,
} from "../models/update-dataset-request-dto.js";
import type { Servers } from "../servers.js";

/**
 * Custom Data Dataset API
 */
export class CustomDataDatasetApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Creates a new dataset for a Custom Data schema
   *
   * @remarks
   * Creates an empty dataset for a specific Custom Data schema
   *
   * @returns Successful response
   *
   * @throws {@link CustomDataDatasetApi.CreateDatasetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDataset(
    request: CustomDataDatasetApi.CreateDatasetRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDataDatasetApi.CreateDatasetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCustomObjectsServiceCustomDataDatasetApi(
          "/v1/{accountId}/data/{objectId}",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "objectId", value: request.objectId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createDatasetRequestDtoSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDataDatasetApi.CreateDatasetError,
      },
      options,
    );
  }

  /**
   * Deletes the dataset based on the provided dataset Id
   *
   * @remarks
   * Permanently removes a dataset and all its data
   *
   * @returns Successful response
   *
   * @throws {@link CustomDataDatasetApi.DeleteDatasetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDataset(
    request: CustomDataDatasetApi.DeleteDatasetRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDataDatasetApi.DeleteDatasetError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultCustomObjectsServiceCustomDataDatasetApi(
          "/v1/{accountId}/data/{objectId}/{identifier}",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "objectId", value: request.objectId, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDataDatasetApi.DeleteDatasetError,
      },
      options,
    );
  }

  /**
   * Delete records from a dataset based on the provided IDs or ID range
   *
   * @returns Successful response
   *
   * @throws {@link CustomDataDatasetApi.DeleteIdsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteIds(
    request: CustomDataDatasetApi.DeleteIdsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDataDatasetApi.DeleteIdsError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultCustomObjectsServiceCustomDataDatasetApi(
          "/v1/{accountId}/data/{objectId}/{identifier}/ids",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "objectId", value: request.objectId, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: deleteRecordsRequestDtoSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDataDatasetApi.DeleteIdsError,
      },
      options,
    );
  }

  /**
   * Retrieves the details for a dataset using its ID or name
   *
   * @remarks
   * Returns detailed information about a dataset
   *
   * @returns Dataset details retrieved successfully
   *
   * @throws {@link CustomDataDatasetApi.DescribeDatasetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDataset(
    request: CustomDataDatasetApi.DescribeDatasetRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDataDatasetApi.DescribeDatasetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCustomObjectsServiceCustomDataDatasetApi(
          "/v1/{accountId}/data/{objectId}/{identifier}",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "objectId", value: request.objectId, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDataDatasetApi.DescribeDatasetError,
      },
      options,
    );
  }

  /**
   * Download the report for the provided Job Id
   *
   * @remarks
   * Returns a report for a completed job
   *
   * @returns Successful response
   *
   * @throws {@link CustomDataDatasetApi.GetJobReportError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getJobReport(
    request: CustomDataDatasetApi.GetJobReportRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, CustomDataDatasetApi.GetJobReportError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCustomObjectsServiceCustomDataDatasetApi(
          "/v1/{accountId}/data/report/{jobId}",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "jobId", value: request.jobId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CustomDataDatasetApi.GetJobReportError,
      },
      options,
    );
  }

  /**
   * Retrieve the status for the Job Id
   *
   * @remarks
   * If complete and not successful, also retrieves the report download endpoint
   *
   * @returns Successful response
   *
   * @throws {@link CustomDataDatasetApi.GetJobStatusError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getJobStatus(
    request: CustomDataDatasetApi.GetJobStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDataDatasetApi.GetJobStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCustomObjectsServiceCustomDataDatasetApi(
          "/v1/{accountId}/data/status/{jobId}",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "jobId", value: request.jobId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDataDatasetApi.GetJobStatusError,
      },
      options,
    );
  }

  /**
   * Ingests a CSV or JSON file for a specific dataset or object
   *
   * @remarks
   * Uploads and processes a data file for the specified dataset
   *
   * @returns Successful response
   *
   * @throws {@link CustomDataDatasetApi.IngestFileError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  ingestFile(
    request: CustomDataDatasetApi.IngestFileRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDataDatasetApi.IngestFileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCustomObjectsServiceCustomDataDatasetApi(
          "/v1/{accountId}/data/{objectId}/{identifier}/file",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "objectId", value: request.objectId, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [
          {
            name: "ingestMode",
            value: request.ingestMode,
            schema: s.defaulted(ingestModeSchema, IngestMode.Upsert),
          },
          {
            name: "createNewDataset",
            value: request.createNewDataset,
            schema: s.defaulted(s.boolean(), false),
          },
          {
            name: "abortOnInvalidRow",
            value: request.abortOnInvalidRow,
            schema: s.defaulted(s.boolean(), false),
          },
          { name: "description", value: request.description, schema: s.optional(s.string()) },
          { name: "fileType", value: request.fileType, schema: s.defaulted(s.string(), "csv") },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "multipart", value: [{ kind: "file", name: "file", value: request.file }] },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDataDatasetApi.IngestFileError,
      },
      options,
    );
  }

  /**
   * Ingests a JSON stream for a specific dataset or object
   *
   * @remarks
   * Processes a JSON data stream for the specified dataset
   *
   * @returns Successful response
   *
   * @throws {@link CustomDataDatasetApi.IngestJsonStreamError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  ingestJsonStream(
    request: CustomDataDatasetApi.IngestJsonStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDataDatasetApi.IngestJsonStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCustomObjectsServiceCustomDataDatasetApi(
          "/v1/{accountId}/data/{objectId}/{identifier}/json",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "objectId", value: request.objectId, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [
          { name: "ingestMode", value: request.ingestMode, schema: s.string() },
          { name: "abortOnInvalidRow", value: request.abortOnInvalidRow, schema: s.boolean() },
          { name: "description", value: request.description, schema: s.optional(s.string()) },
          {
            name: "createNewDataset",
            value: request.createNewDataset,
            schema: s.defaulted(s.boolean(), false),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDataDatasetApi.IngestJsonStreamError,
      },
      options,
    );
  }

  /**
   * Retrieves a list of all datasets for the account
   *
   * @remarks
   * Returns all datasets available for the account
   *
   * @returns Successful response
   *
   * @throws {@link CustomDataDatasetApi.ListAllDatasetsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAllDatasets(
    request: CustomDataDatasetApi.ListAllDatasetsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDataDatasetApi.ListAllDatasetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultCustomObjectsServiceCustomDataDatasetApi("/v1/{accountId}/data/all"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "accountId", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDataDatasetApi.ListAllDatasetsError,
      },
      options,
    );
  }

  /**
   * Retrieves a list of all datasets for a specific schema
   *
   * @remarks
   * Returns all datasets for a specific custom object schema
   *
   * @returns Successful response
   *
   * @throws {@link CustomDataDatasetApi.ListDatasetsBySchemaIdError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDatasetsBySchemaId(
    request: CustomDataDatasetApi.ListDatasetsBySchemaIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDataDatasetApi.ListDatasetsBySchemaIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultCustomObjectsServiceCustomDataDatasetApi(
          "/v1/{accountId}/data/{objectId}/all",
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
        errorFactory: CustomDataDatasetApi.ListDatasetsBySchemaIdError,
      },
      options,
    );
  }

  /**
   * Updates a dataset's name and description
   *
   * @remarks
   * Modifies metadata for an existing dataset
   *
   * @returns Dataset successfully updated
   *
   * @throws {@link CustomDataDatasetApi.UpdateDatasetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDataset(
    request: CustomDataDatasetApi.UpdateDatasetRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDataDatasetApi.UpdateDatasetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCustomObjectsServiceCustomDataDatasetApi(
          "/v1/{accountId}/data/{objectId}/{identifier}",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "objectId", value: request.objectId, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updateDatasetRequestDtoSchema },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDataDatasetApi.UpdateDatasetError,
      },
      options,
    );
  }

  /**
   * Validates a file against a schema without ingesting data
   *
   * @remarks
   * Checks if a file is valid for the specified schema
   *
   * @returns Successful response
   *
   * @throws {@link CustomDataDatasetApi.ValidateFileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  validateFile(
    request: CustomDataDatasetApi.ValidateFileRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomDataDatasetApi.ValidateFileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultCustomObjectsServiceCustomDataDatasetApi(
          "/v1/{accountId}/data/{objectId}/validate",
        ),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "objectId", value: request.objectId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "multipart",
          value: [
            { kind: "file", name: "file", value: request.file },
            { kind: "text", name: "fileType", value: request.fileType, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomDataDatasetApi.ValidateFileError,
      },
      options,
    );
  }
}

export namespace CustomDataDatasetApi {
  export type CreateDatasetRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The schema ID for this request */
    objectId: string;
    body: CreateDatasetRequestDto;
  };

  export class CreateDatasetError extends ApiError {
    declare readonly payload:
      | Declared<"httpErrorResponse", HttpErrorResponse>
      | Declared<"httpErrorResponse2", HttpErrorResponse>
      | Declared<"error403", Record<string, unknown>>
      | Declared<"httpErrorResponse3", HttpErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDatasetError> = [
      { on: 400, kind: "httpErrorResponse", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 401, kind: "httpErrorResponse2", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 403, kind: "error403", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 500, kind: "httpErrorResponse3", decode: { kind: "json", schema: httpErrorResponseSchema } },
    ];
  }

  export type DeleteDatasetRequest = {
    /** The Act-On account Id for the deletion request */
    accountId: string;
    /** The Custom Object Id for the deletion request */
    objectId: string;
    /** The custom object dataset Id or dataset name for the deletion request */
    identifier: string;
  };

  export class DeleteDatasetError extends ApiError {
    declare readonly payload:
      | Declared<"httpErrorResponse", HttpErrorResponse>
      | Declared<"httpErrorResponse2", HttpErrorResponse>
      | Declared<"error403", Record<string, unknown>>
      | Declared<"httpErrorResponse3", HttpErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDatasetError> = [
      { on: 400, kind: "httpErrorResponse", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 401, kind: "httpErrorResponse2", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 403, kind: "error403", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 500, kind: "httpErrorResponse3", decode: { kind: "json", schema: httpErrorResponseSchema } },
    ];
  }

  export type DeleteIdsRequest = {
    /** The Act-On account Id for the deletion request */
    accountId: string;
    /** The custom object schema Id for the deletion request */
    objectId: string;
    /** The custom object dataset Id or name for the deletion request */
    identifier: string;
    body: DeleteRecordsRequestDto;
  };

  export class DeleteIdsError extends ApiError {
    declare readonly payload:
      | Declared<"httpErrorResponse", HttpErrorResponse>
      | Declared<"httpErrorResponse2", HttpErrorResponse>
      | Declared<"error403", Record<string, unknown>>
      | Declared<"httpErrorResponse3", HttpErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIdsError> = [
      { on: 400, kind: "httpErrorResponse", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 401, kind: "httpErrorResponse2", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 403, kind: "error403", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 500, kind: "httpErrorResponse3", decode: { kind: "json", schema: httpErrorResponseSchema } },
    ];
  }

  export type DescribeDatasetRequest = {
    /** The Act-On account Id */
    accountId: string;
    /** The Custom Object Id */
    objectId: string;
    /** The dataset ID or name */
    identifier: string;
  };

  export class DescribeDatasetError extends ApiError {
    declare readonly payload:
      | Declared<"httpErrorResponse", HttpErrorResponse>
      | Declared<"httpErrorResponse2", HttpErrorResponse>
      | Declared<"error403", Record<string, unknown>>
      | Declared<"error404", Record<string, unknown>>
      | Declared<"httpErrorResponse3", HttpErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDatasetError> = [
      { on: 400, kind: "httpErrorResponse", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 401, kind: "httpErrorResponse2", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 403, kind: "error403", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 500, kind: "httpErrorResponse3", decode: { kind: "json", schema: httpErrorResponseSchema } },
    ];
  }

  export type GetJobReportRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The custom object job Id for this request */
    jobId: string;
  };

  export class GetJobReportError extends ApiError {
    declare readonly payload:
      | Declared<"httpErrorResponse", HttpErrorResponse>
      | Declared<"httpErrorResponse2", HttpErrorResponse>
      | Declared<"error403", undefined>
      | Declared<"error415", undefined>
      | Declared<"httpErrorResponse3", HttpErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetJobReportError> = [
      { on: 400, kind: "httpErrorResponse", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 401, kind: "httpErrorResponse2", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 415, kind: "error415", decode: { kind: "empty" } },
      { on: 500, kind: "httpErrorResponse3", decode: { kind: "json", schema: httpErrorResponseSchema } },
    ];
  }

  export type GetJobStatusRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The custom object job Id for this request */
    jobId: string;
  };

  export class GetJobStatusError extends ApiError {
    declare readonly payload:
      | Declared<"httpErrorResponse", HttpErrorResponse>
      | Declared<"httpErrorResponse2", HttpErrorResponse>
      | Declared<"error403", Record<string, unknown>>
      | Declared<"error415", Record<string, unknown>>
      | Declared<"httpErrorResponse3", HttpErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetJobStatusError> = [
      { on: 400, kind: "httpErrorResponse", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 401, kind: "httpErrorResponse2", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 403, kind: "error403", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 500, kind: "httpErrorResponse3", decode: { kind: "json", schema: httpErrorResponseSchema } },
    ];
  }

  export type IngestFileRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The Custom ObjectId for this request */
    objectId: string;
    /** The dataset ID or name */
    identifier: string;
    /** The ingest mode (UPSERT, REPLACE, or DELETE) @default IngestMode.Upsert */
    ingestMode?: IngestMode;
    /** Whether to create a new dataset @default false */
    createNewDataset?: boolean;
    /** Whether to abort on invalid row @default false */
    abortOnInvalidRow?: boolean;
    /** Dataset description */
    description?: string;
    /** File type (csv or json) @default "csv" */
    fileType?: string;
    file: FileInput;
  };

  export class IngestFileError extends ApiError {
    declare readonly payload:
      | Declared<"httpErrorResponse", HttpErrorResponse>
      | Declared<"httpErrorResponse2", HttpErrorResponse>
      | Declared<"error403", Record<string, unknown>>
      | Declared<"error409", Record<string, unknown>>
      | Declared<"error415", Record<string, unknown>>
      | Declared<"httpErrorResponse3", HttpErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<IngestFileError> = [
      { on: 400, kind: "httpErrorResponse", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 401, kind: "httpErrorResponse2", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 403, kind: "error403", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 409, kind: "error409", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 500, kind: "httpErrorResponse3", decode: { kind: "json", schema: httpErrorResponseSchema } },
    ];
  }

  export type IngestJsonStreamRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The Custom ObjectId for this request */
    objectId: string;
    /** The dataset ID or name */
    identifier: string;
    /** The ingest mode (upsert, replace, or delete) */
    ingestMode: string;
    /** Whether to abort processing on invalid data */
    abortOnInvalidRow: boolean;
    /** Optional description for the dataset */
    description?: string;
    /** Whether to create a new dataset @default false */
    createNewDataset?: boolean;
  };

  export class IngestJsonStreamError extends ApiError {
    declare readonly payload:
      | Declared<"httpErrorResponse", HttpErrorResponse>
      | Declared<"httpErrorResponse2", HttpErrorResponse>
      | Declared<"error403", Record<string, unknown>>
      | Declared<"error409", Record<string, unknown>>
      | Declared<"error415", Record<string, unknown>>
      | Declared<"httpErrorResponse3", HttpErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<IngestJsonStreamError> = [
      { on: 400, kind: "httpErrorResponse", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 401, kind: "httpErrorResponse2", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 403, kind: "error403", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 409, kind: "error409", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 500, kind: "httpErrorResponse3", decode: { kind: "json", schema: httpErrorResponseSchema } },
    ];
  }

  export type ListAllDatasetsRequest = {
    /** The Act-On account Id */
    accountId: string;
  };

  export class ListAllDatasetsError extends ApiError {
    declare readonly payload:
      | Declared<"httpErrorResponse", HttpErrorResponse>
      | Declared<"httpErrorResponse2", HttpErrorResponse>
      | Declared<"error403", Record<string, unknown>>
      | Declared<"httpErrorResponse3", HttpErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAllDatasetsError> = [
      { on: 400, kind: "httpErrorResponse", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 401, kind: "httpErrorResponse2", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 403, kind: "error403", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 500, kind: "httpErrorResponse3", decode: { kind: "json", schema: httpErrorResponseSchema } },
    ];
  }

  export type ListDatasetsBySchemaIdRequest = {
    /** The Act-On account Id */
    accountId: string;
    /** The schema Id */
    objectId: string;
  };

  export class ListDatasetsBySchemaIdError extends ApiError {
    declare readonly payload:
      | Declared<"httpErrorResponse", HttpErrorResponse>
      | Declared<"httpErrorResponse2", HttpErrorResponse>
      | Declared<"error403", Record<string, unknown>>
      | Declared<"httpErrorResponse3", HttpErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDatasetsBySchemaIdError> = [
      { on: 400, kind: "httpErrorResponse", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 401, kind: "httpErrorResponse2", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 403, kind: "error403", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 500, kind: "httpErrorResponse3", decode: { kind: "json", schema: httpErrorResponseSchema } },
    ];
  }

  export type UpdateDatasetRequest = {
    /** The Act-On account Id */
    accountId: string;
    /** The Custom Object Id */
    objectId: string;
    /** The dataset ID or name */
    identifier: string;
    body: UpdateDatasetRequestDto;
  };

  export class UpdateDatasetError extends ApiError {
    declare readonly payload:
      | Declared<"httpErrorResponse", HttpErrorResponse>
      | Declared<"httpErrorResponse2", HttpErrorResponse>
      | Declared<"error403", Record<string, unknown>>
      | Declared<"error404", Record<string, unknown>>
      | Declared<"error409", Record<string, unknown>>
      | Declared<"httpErrorResponse3", HttpErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDatasetError> = [
      { on: 400, kind: "httpErrorResponse", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 401, kind: "httpErrorResponse2", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 403, kind: "error403", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 409, kind: "error409", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 500, kind: "httpErrorResponse3", decode: { kind: "json", schema: httpErrorResponseSchema } },
    ];
  }

  export type ValidateFileRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The schema Id for this request */
    objectId: string;
    /** The file to validate. */
    file: FileInput;
    /** The type of file being ingested. Either csv or json. Default is csv. */
    fileType?: string;
  };

  export class ValidateFileError extends ApiError {
    declare readonly payload:
      | Declared<"httpErrorResponse", HttpErrorResponse>
      | Declared<"httpErrorResponse2", HttpErrorResponse>
      | Declared<"error403", Record<string, unknown>>
      | Declared<"error409", Record<string, unknown>>
      | Declared<"error415", Record<string, unknown>>
      | Declared<"httpErrorResponse3", HttpErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ValidateFileError> = [
      { on: 400, kind: "httpErrorResponse", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 401, kind: "httpErrorResponse2", decode: { kind: "json", schema: httpErrorResponseSchema } },
      { on: 403, kind: "error403", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 409, kind: "error409", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 500, kind: "httpErrorResponse3", decode: { kind: "json", schema: httpErrorResponseSchema } },
    ];
  }
}
