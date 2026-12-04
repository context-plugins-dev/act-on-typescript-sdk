import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  api1FormReportResponseSchema,
  type Api1FormReportResponse,
} from "../models/api1-form-report-response.js";
import {
  api1FormReport400ErrorGetFormReportSchema,
  type Api1FormReport400ErrorGetFormReport,
} from "../models/api1-form-report400-error-get-form-report.js";
import { api1FormResponseSchema, type Api1FormResponse } from "../models/api1-form-response.js";
import type { Servers } from "../servers.js";

export class Form {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get classic form URLs
   *
   * @remarks
   * Get the promotional URLs associated with the specified form, by form ID. To get a listing of
   * forms in an account with their associated IDs, use the Get Forms List API.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getClassicFormUrls(
    request: Form.GetClassicFormUrlsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/form/{id}/urls"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get form list
   *
   * @remarks
   * Get a list of the forms in your Forms repository.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getFormList(options?: RequestOptions): ApiPromise<Api1FormResponse[], ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/form"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => api1FormResponseSchema)) },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get form report
   *
   * @remarks
   * Get a report on a form by ID.
   *
   * @returns 200
   *
   * @throws {@link Form.GetFormReportError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getFormReport(
    request: Form.GetFormReportRequest,
    options?: RequestOptions,
  ): ApiPromise<Api1FormReportResponse, Form.GetFormReportError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/form/{id}/report"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: api1FormReportResponseSchema },
        errorFactory: Form.GetFormReportError,
      },
      options,
    );
  }
}

export namespace Form {
  export type GetClassicFormUrlsRequest = {
    /** Specify the ID of the classic form */
    id: string;
  };

  export type GetFormReportRequest = {
    /** Specify the ID of the form */
    id: string;
  };

  export class GetFormReportError extends ApiError {
    declare readonly payload:
      | Declared<"api1FormReport400ErrorGetFormReport", Api1FormReport400ErrorGetFormReport>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFormReportError> = [
      {
        on: 400,
        kind: "api1FormReport400ErrorGetFormReport",
        decode: { kind: "json", schema: api1FormReport400ErrorGetFormReportSchema },
      },
    ];
  }
}
