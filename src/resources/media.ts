import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  api1MediaReportResponseSchema,
  type Api1MediaReportResponse,
} from "../models/api1-media-report-response.js";
import {
  api1MediaReportTimelineResponseSchema,
  type Api1MediaReportTimelineResponse,
} from "../models/api1-media-report-timeline-response.js";
import {
  api1MediaReportTimeline400ErrorGetAMediaTimelineReportSchema,
  type Api1MediaReportTimeline400ErrorGetAMediaTimelineReport,
} from "../models/api1-media-report-timeline400-error-get-amedia-timeline-report.js";
import {
  api1MediaReportViewsResponseSchema,
  type Api1MediaReportViewsResponse,
} from "../models/api1-media-report-views-response.js";
import {
  api1MediaReportViews400ErrorGetAMediaViewReportSchema,
  type Api1MediaReportViews400ErrorGetAMediaViewReport,
} from "../models/api1-media-report-views400-error-get-amedia-view-report.js";
import {
  api1MediaReport400ErrorGetMediaReportSchema,
  type Api1MediaReport400ErrorGetMediaReport,
} from "../models/api1-media-report400-error-get-media-report.js";
import {
  api1MediaRequestAddAMediaFileSchema,
  type Api1MediaRequestAddAMediaFile,
} from "../models/api1-media-request-add-amedia-file.js";
import { api1MediaRequestSchema, type Api1MediaRequest } from "../models/api1-media-request.js";
import {
  api1MediaResponseDeleteAMediaObjectSchema,
  type Api1MediaResponseDeleteAMediaObject,
} from "../models/api1-media-response-delete-amedia-object.js";
import {
  api1MediaResponseGetMediaFileSchema,
  type Api1MediaResponseGetMediaFile,
} from "../models/api1-media-response-get-media-file.js";
import {
  api1MediaResponseWithStatusSchema,
  type Api1MediaResponseWithStatus,
} from "../models/api1-media-response-with-status.js";
import { api1MediaResponseSchema, type Api1MediaResponse } from "../models/api1-media-response.js";
import {
  api1Media400ErrorUpdateMediaFileSchema,
  type Api1Media400ErrorUpdateMediaFile,
} from "../models/api1-media400-error-update-media-file.js";
import {
  api1Media403ErrorAddAMediaFileSchema,
  type Api1Media403ErrorAddAMediaFile,
} from "../models/api1-media403-error-add-amedia-file.js";
import {
  api1Media404ErrorDeleteAMediaObjectSchema,
  type Api1Media404ErrorDeleteAMediaObject,
} from "../models/api1-media404-error-delete-amedia-object.js";
import type { Servers } from "../servers.js";

export class Media {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add a media file
   *
   * @remarks
   * Add a media file to your account.
   *
   * @returns 200
   *
   * @throws {@link Media.AddAMediaFileError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addAMediaFile(
    request: Media.AddAMediaFileRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Api1MediaResponseWithStatus, Media.AddAMediaFileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/1/media"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => api1MediaRequestAddAMediaFileSchema)),
        },
      },
      {
        success: { kind: "json", schema: api1MediaResponseWithStatusSchema },
        errorFactory: Media.AddAMediaFileError,
      },
      options,
    );
  }

  /**
   * Delete a media object
   *
   * @remarks
   * Delete a media file from your account.
   *
   * @returns 200
   *
   * @throws {@link Media.DeleteAMediaObjectError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAMediaObject(
    request: Media.DeleteAMediaObjectRequest,
    options?: RequestOptions,
  ): ApiPromise<Api1MediaResponseDeleteAMediaObject, Media.DeleteAMediaObjectError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/1/media/{id}"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: api1MediaResponseDeleteAMediaObjectSchema },
        errorFactory: Media.DeleteAMediaObjectError,
      },
      options,
    );
  }

  /**
   * Get a media timeline report
   *
   * @remarks
   * Get a timeline report for specified media.
   *
   * @returns 200
   *
   * @throws {@link Media.GetAMediaTimelineReportError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAMediaTimelineReport(
    request: Media.GetAMediaTimelineReportRequest,
    options?: RequestOptions,
  ): ApiPromise<Api1MediaReportTimelineResponse[], Media.GetAMediaTimelineReportError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/media/{id}/report/timeline"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => api1MediaReportTimelineResponseSchema)) },
        errorFactory: Media.GetAMediaTimelineReportError,
      },
      options,
    );
  }

  /**
   * Get a media view report
   *
   * @remarks
   * Get a media view report from your account.
   *
   * @returns 200
   *
   * @throws {@link Media.GetAMediaViewReportError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAMediaViewReport(
    request: Media.GetAMediaViewReportRequest,
    options?: RequestOptions,
  ): ApiPromise<Api1MediaReportViewsResponse[], Media.GetAMediaViewReportError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/media/{id}/report/views"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => api1MediaReportViewsResponseSchema)) },
        errorFactory: Media.GetAMediaViewReportError,
      },
      options,
    );
  }

  /**
   * Get media file
   *
   * @remarks
   * Gets a path to the specified media file that was previously added to your account.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMediaFile(
    request: Media.GetMediaFileRequest,
    options?: RequestOptions,
  ): ApiPromise<Api1MediaResponseGetMediaFile, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/media/{id}"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: api1MediaResponseGetMediaFileSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get media list
   *
   * @remarks
   * Get a listing of media objects stored in your account.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMediaList(options?: RequestOptions): ApiPromise<Api1MediaResponse[], ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/media/"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => api1MediaResponseSchema)) },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get media message report
   *
   * @remarks
   * Get a media message report from your account.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMediaMessageReport(
    request: Media.GetMediaMessageReportRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/media/{id}/report/messages"),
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
   * Get media report
   *
   * @remarks
   * Get a report on the specified media from your account.
   *
   * @returns 200
   *
   * @throws {@link Media.GetMediaReportError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMediaReport(
    request: Media.GetMediaReportRequest,
    options?: RequestOptions,
  ): ApiPromise<Api1MediaReportResponse, Media.GetMediaReportError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/media/{id}/report/"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: api1MediaReportResponseSchema },
        errorFactory: Media.GetMediaReportError,
      },
      options,
    );
  }

  /**
   * Update Media File
   *
   * @remarks
   * Update/replace an existing media file in your account.
   *
   * @returns 200
   *
   * @throws {@link Media.UpdateMediaFileError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateMediaFile(
    request: Media.UpdateMediaFileRequest,
    options?: RequestOptions,
  ): ApiPromise<Api1MediaResponseWithStatus, Media.UpdateMediaFileError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/1/media/{id}"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => api1MediaRequestSchema)) },
      },
      {
        success: { kind: "json", schema: api1MediaResponseWithStatusSchema },
        errorFactory: Media.UpdateMediaFileError,
      },
      options,
    );
  }
}

export namespace Media {
  export type AddAMediaFileRequest = {
    body?: Api1MediaRequestAddAMediaFile;
  };

  export class AddAMediaFileError extends ApiError {
    declare readonly payload:
      | Declared<"api1Media403ErrorAddAMediaFile", Api1Media403ErrorAddAMediaFile>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddAMediaFileError> = [
      {
        on: 403,
        kind: "api1Media403ErrorAddAMediaFile",
        decode: { kind: "json", schema: api1Media403ErrorAddAMediaFileSchema },
      },
    ];
  }

  export type DeleteAMediaObjectRequest = {
    /** The id of the media object you want to delete */
    id: string;
  };

  export class DeleteAMediaObjectError extends ApiError {
    declare readonly payload:
      | Declared<"api1Media404ErrorDeleteAMediaObject", Api1Media404ErrorDeleteAMediaObject>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAMediaObjectError> = [
      {
        on: 404,
        kind: "api1Media404ErrorDeleteAMediaObject",
        decode: { kind: "json", schema: api1Media404ErrorDeleteAMediaObjectSchema },
      },
    ];
  }

  export type GetAMediaTimelineReportRequest = {
    /** Specify the ID of the media object */
    id: string;
  };

  export class GetAMediaTimelineReportError extends ApiError {
    declare readonly payload:
      | Declared<
          "api1MediaReportTimeline400ErrorGetAMediaTimelineReport",
          Api1MediaReportTimeline400ErrorGetAMediaTimelineReport
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAMediaTimelineReportError> = [
      {
        on: 400,
        kind: "api1MediaReportTimeline400ErrorGetAMediaTimelineReport",
        decode: { kind: "json", schema: api1MediaReportTimeline400ErrorGetAMediaTimelineReportSchema },
      },
    ];
  }

  export type GetAMediaViewReportRequest = {
    /** Specify the ID of the media object */
    id: string;
  };

  export class GetAMediaViewReportError extends ApiError {
    declare readonly payload:
      | Declared<
          "api1MediaReportViews400ErrorGetAMediaViewReport",
          Api1MediaReportViews400ErrorGetAMediaViewReport
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAMediaViewReportError> = [
      {
        on: 400,
        kind: "api1MediaReportViews400ErrorGetAMediaViewReport",
        decode: { kind: "json", schema: api1MediaReportViews400ErrorGetAMediaViewReportSchema },
      },
    ];
  }

  export type GetMediaFileRequest = {
    /** Specify the ID of the media file */
    id: string;
  };

  export type GetMediaMessageReportRequest = {
    /** Specify the ID of the media object */
    id: string;
  };

  export type GetMediaReportRequest = {
    /** Specify the ID of the media object */
    id: string;
  };

  export class GetMediaReportError extends ApiError {
    declare readonly payload:
      | Declared<"api1MediaReport400ErrorGetMediaReport", Api1MediaReport400ErrorGetMediaReport>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMediaReportError> = [
      {
        on: 400,
        kind: "api1MediaReport400ErrorGetMediaReport",
        decode: { kind: "json", schema: api1MediaReport400ErrorGetMediaReportSchema },
      },
    ];
  }

  export type UpdateMediaFileRequest = {
    /** Specify the ID of the media file */
    id: string;
    body?: Api1MediaRequest;
  };

  export class UpdateMediaFileError extends ApiError {
    declare readonly payload:
      | Declared<"api1Media400ErrorUpdateMediaFile", Api1Media400ErrorUpdateMediaFile>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMediaFileError> = [
      {
        on: 400,
        kind: "api1Media400ErrorUpdateMediaFile",
        decode: { kind: "json", schema: api1Media400ErrorUpdateMediaFileSchema },
      },
    ];
  }
}
