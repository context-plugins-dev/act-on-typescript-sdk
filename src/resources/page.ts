import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  api1PageReportResponseSchema,
  type Api1PageReportResponse,
} from "../models/api1-page-report-response.js";
import {
  api1PageReport400ErrorGetLandingPageReportSchema,
  type Api1PageReport400ErrorGetLandingPageReport,
} from "../models/api1-page-report400-error-get-landing-page-report.js";
import { api1PageResponseSchema, type Api1PageResponse } from "../models/api1-page-response.js";
import type { Servers } from "../servers.js";

export class Page {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete landing page
   *
   * @remarks
   * Delete a page
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteLandingPage(
    request: Page.DeleteLandingPageRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/1/page/{id}"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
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
   * Get landing page
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLandingPage(
    request: Page.GetLandingPageRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/page/{id}"),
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
   * Get landing page list
   *
   * @remarks
   * Get a list of pages in the account.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLandingPageList(options?: RequestOptions): ApiPromise<Api1PageResponse[], ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/page"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => api1PageResponseSchema)) },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get landing page report
   *
   * @remarks
   * Get a list of the pages listed in the account.
   *
   * @returns 200
   *
   * @throws {@link Page.GetLandingPageReportError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLandingPageReport(
    request: Page.GetLandingPageReportRequest,
    options?: RequestOptions,
  ): ApiPromise<Api1PageReportResponse, Page.GetLandingPageReportError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/page/{id}/report"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: api1PageReportResponseSchema },
        errorFactory: Page.GetLandingPageReportError,
      },
      options,
    );
  }

  /**
   * Get landing page URLs
   *
   * @remarks
   * Get the URLs for the specified promotional page.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLandingPageUrls(
    request: Page.GetLandingPageUrlsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/page/{id}/urls"),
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
}

export namespace Page {
  export type DeleteLandingPageRequest = {
    /** Specify the ID of the landing page */
    id: string;
  };

  export type GetLandingPageRequest = {
    /** Specify the ID of the landing page */
    id: string;
  };

  export type GetLandingPageReportRequest = {
    /** Specify the ID of the landing page */
    id: string;
  };

  export class GetLandingPageReportError extends ApiError {
    declare readonly payload:
      | Declared<"api1PageReport400ErrorGetLandingPageReport", Api1PageReport400ErrorGetLandingPageReport>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLandingPageReportError> = [
      {
        on: 400,
        kind: "api1PageReport400ErrorGetLandingPageReport",
        decode: { kind: "json", schema: api1PageReport400ErrorGetLandingPageReportSchema },
      },
    ];
  }

  export type GetLandingPageUrlsRequest = {
    /** Specify the ID of the landing page. */
    id: string;
  };
}
