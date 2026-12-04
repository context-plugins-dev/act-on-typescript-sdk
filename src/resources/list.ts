import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { api1ListOptinRequestSchema, type Api1ListOptinRequest } from "../models/api1-list-optin-request.js";
import {
  api1ListOptoutRequestSchema,
  type Api1ListOptoutRequest,
} from "../models/api1-list-optout-request.js";
import {
  api1ListRecordResponseAddAContactSchema,
  type Api1ListRecordResponseAddAContact,
} from "../models/api1-list-record-response-add-acontact.js";
import {
  api1ListRecordResponseDeleteRecordsFromAListSchema,
  type Api1ListRecordResponseDeleteRecordsFromAList,
} from "../models/api1-list-record-response-delete-records-from-alist.js";
import {
  api1ListRecordResponseSchema,
  type Api1ListRecordResponse,
} from "../models/api1-list-record-response.js";
import {
  api1ListRecord400ErrorModelSchema,
  type Api1ListRecord400ErrorModel,
} from "../models/api1-list-record400-error-model.js";
import {
  api1ListRequestUpdateOrMergeAListSchema,
  type Api1ListRequestUpdateOrMergeAList,
} from "../models/api1-list-request-update-or-merge-alist.js";
import { api1ListRequestSchema, type Api1ListRequest } from "../models/api1-list-request.js";
import {
  api1ListResponseUpdateOrMergeAListSchema,
  type Api1ListResponseUpdateOrMergeAList,
} from "../models/api1-list-response-update-or-merge-alist.js";
import { api1ListResponseSchema, type Api1ListResponse } from "../models/api1-list-response.js";
import {
  api1ListStatus400ErrorGetListUploadStatusSchema,
  type Api1ListStatus400ErrorGetListUploadStatus,
} from "../models/api1-list-status400-error-get-list-upload-status.js";
import {
  api1ListResponseUpdateOrMergeAListOneOfSchema,
  type Api1ListResponseUpdateOrMergeAListOneOf,
} from "../models/unions/api1-list-response-update-or-merge-alist-one-of.js";
import {
  api1ListStatusResponseSchema,
  type Api1ListStatusResponse,
} from "../models/unions/api1-list-status-response.js";
import type { Servers } from "../servers.js";

export class List {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add a contact
   *
   * @remarks
   * Add a contact record to the specified list.
   *
   * @returns 200
   *
   * @throws {@link List.AddAContactError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addAContact(
    request: List.AddAContactRequest,
    options?: RequestOptions,
  ): ApiPromise<Api1ListRecordResponseAddAContact, List.AddAContactError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/1/list/{listid}/record"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "listid", value: request.listid, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "RAW_BODY", value: request.rawBody, schema: s.optional(s.string()) }],
        },
      },
      {
        success: { kind: "json", schema: api1ListRecordResponseAddAContactSchema },
        errorFactory: List.AddAContactError,
      },
      options,
    );
  }

  /**
   * Create a new list
   *
   * @remarks
   * Create a new list in your account.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createANewList(
    request: List.CreateANewListRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/1/list"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => api1ListRequestSchema)) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Delete a contact
   *
   * @remarks
   * Remove the specified contact record from the specified list.
   *
   * @returns 200
   *
   * @throws {@link List.DeleteAContactError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAContact(
    request: List.DeleteAContactRequest,
    options?: RequestOptions,
  ): ApiPromise<Api1ListRecordResponse, List.DeleteAContactError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/1/list/{listid}/record/{recordid}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "listid", value: request.listid, schema: s.string() },
          { name: "recordid", value: request.recordid, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: api1ListRecordResponseSchema },
        errorFactory: List.DeleteAContactError,
      },
      options,
    );
  }

  /**
   * Delete a list
   *
   * @remarks
   * Delete the specified list from your account.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAList(
    request: List.DeleteAListRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/1/list/{listid}"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "listid", value: request.listid, schema: s.string() }],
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
   * Delete records from a list
   *
   * @remarks
   * Delete multiple records from the specified list.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRecordsFromAList(
    request: List.DeleteRecordsFromAListRequest,
    options?: RequestOptions,
  ): ApiPromise<Api1ListRecordResponseDeleteRecordsFromAList, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/1/list/{listid}/record"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "listid", value: request.listid, schema: s.string() }],
        query: [{ name: "contactids", value: request.contactids, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: api1ListRecordResponseDeleteRecordsFromAListSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Download List
   *
   * @remarks
   * Get listing of lists
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  downloadList(
    request: List.DownloadListRequest,
    options?: RequestOptions,
  ): ApiPromise<Api1ListResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/list/{listid}"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "listid", value: request.listid, schema: s.string() }],
        query: [
          { name: "count", value: request.count, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
          { name: "modbefore", value: request.modbefore, schema: s.optional(s.string()) },
          { name: "modafter", value: request.modafter, schema: s.optional(s.string()) },
          { name: "createdbefore", value: request.createdbefore, schema: s.optional(s.string()) },
          { name: "createdafter", value: request.createdafter, schema: s.optional(s.string()) },
          { name: "fields", value: request.fields, schema: s.optional(s.string()) },
          { name: "datequalifiers", value: request.datequalifiers, schema: s.optional(s.string()) },
          { name: "responseformat", value: request.responseformat, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: api1ListResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get contact from list based on cookie ID or e-mail
   *
   * @remarks
   * Gets a contact record from a list based on a cookie ID and/or email address.
   *
   * @returns 200
   *
   * @throws {@link List.GetContactFromListBasedOnCookieIdOrEMailError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContactFromListBasedOnCookieIdOrEMail(
    request: List.GetContactFromListBasedOnCookieIdOrEMailRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, List.GetContactFromListBasedOnCookieIdOrEMailError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/list/lookup/{listid}"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "listid", value: request.listid, schema: s.string() }],
        query: [
          { name: "email", value: request.email, schema: s.optional(s.string()) },
          { name: "cookieid", value: request.cookieid, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: List.GetContactFromListBasedOnCookieIdOrEMailError,
      },
      options,
    );
  }

  /**
   * Get contact history and score
   *
   * @remarks
   * Download a contact record from your account. For information about how to get a contact record
   * when you do not know the record's recID and only have their email address, please review
   * question #8 on our API FAQ
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContactHistoryAndScore(
    request: List.GetContactHistoryAndScoreRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/list/{listid}/record/{recordid}/facts"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "listid", value: request.listid, schema: s.string() },
          { name: "recordid", value: request.recordid, schema: s.string() },
        ],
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
   * Get contact record
   *
   * @remarks
   * Download a contact record from your account. For information about how to get a contact record
   * when you do not know the record's recID and only have their email address, please review
   * question #8 on our API FAQ
   *
   * @returns 200
   *
   * @throws {@link List.GetContactRecordError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContactRecord(
    request: List.GetContactRecordRequest,
    options?: RequestOptions,
  ): ApiPromise<string[], List.GetContactRecordError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/list/{listid}/record/{recordid}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "listid", value: request.listid, schema: s.string() },
          { name: "recordid", value: request.recordid, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.string()) },
        errorFactory: List.GetContactRecordError,
      },
      options,
    );
  }

  /**
   * Get contact record ID based on cookie value
   *
   * @remarks
   * Gets a contact record ID from your account based on a cookie ID.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContactRecordIdBasedOnCookieValue(
    request: List.GetContactRecordIdBasedOnCookieValueRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/list/lookup"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [{ name: "cookie", value: request.cookie, schema: s.optional(s.string()) }],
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
   * Get hard bounce list
   *
   * @remarks
   * Get a list of hard bounces associated with the account.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHardBounceList(
    request: List.GetHardBounceListRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/list/hardbounce"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [
          { name: "count", value: request.count, schema: s.optional(s.string()) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.string(), "0") },
          { name: "createdbefore", value: request.createdbefore, schema: s.optional(s.string()) },
          { name: "createdafter", value: request.createdafter, schema: s.optional(s.string()) },
        ],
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
   * Get list of Act-On Assets
   *
   * @remarks
   * Get listing of lists
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getListOfActOnAssets(
    request: List.GetListOfActOnAssetsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/list"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [
          { name: "listingtype", value: request.listingtype, schema: s.optional(s.string()) },
          { name: "count", value: request.count, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get list upload status
   *
   * @remarks
   * Check on the status of a list upload.
   *
   * @returns 200
   *
   * @throws {@link List.GetListUploadStatusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getListUploadStatus(
    request: List.GetListUploadStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<Api1ListStatusResponse, List.GetListUploadStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/list/{jobid}/status"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "jobid", value: request.jobid, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: api1ListStatusResponseSchema },
        errorFactory: List.GetListUploadStatusError,
      },
      options,
    );
  }

  /**
   * Get Opt Out List
   *
   * @remarks
   * Get a list of spam complaints from your account.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOptOutList(
    request: List.GetOptOutListRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/list/optout"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [
          { name: "count", value: request.count, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
          { name: "createdbefore", value: request.createdbefore, schema: s.optional(s.string()) },
          { name: "createdafter", value: request.createdafter, schema: s.optional(s.string()) },
        ],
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
   * Get rejected records from an upload
   *
   * @remarks
   * Download CSV file containing rejected upload records.
   *
   * @throws {@link List.GetRejectedRecordsFromAnUploadError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRejectedRecordsFromAnUpload(
    request: List.GetRejectedRecordsFromAnUploadRequest = {},
    options?: RequestOptions,
  ): ApiPromise<undefined, List.GetRejectedRecordsFromAnUploadError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/list/rejectedUploadRecords"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [{ name: "filename", value: request.filename, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: List.GetRejectedRecordsFromAnUploadError,
      },
      options,
    );
  }

  /**
   * Get spam complaint list
   *
   * @remarks
   * Get a list of spam complaints from your account.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSpamComplaintList(
    request: List.GetSpamComplaintListRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/list/spamcomplaint"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [
          { name: "count", value: request.count, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
          { name: "createdbefore", value: request.createdbefore, schema: s.optional(s.string()) },
          { name: "createdafter", value: request.createdafter, schema: s.optional(s.string()) },
        ],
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
   * Remove Opt Outs
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeOptOuts1(
    request: List.RemoveOptOuts1Request = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/1/list/optin"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => api1ListOptinRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Update a contact by record ID
   *
   * @remarks
   * Update the specified contact record in the specified list. NOTE: This only updates the
   * identified record in list that you specify.
   *
   * @returns 200
   *
   * @throws {@link List.UpdateAContactByRecordIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAContactByRecordId(
    request: List.UpdateAContactByRecordIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Api1ListRecordResponse, List.UpdateAContactByRecordIdError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/1/list/{listid}/record/{recordid}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "listid", value: request.listid, schema: s.string() },
          { name: "recordid", value: request.recordid, schema: s.string() },
        ],
        query: [{ name: "returncontact", value: request.returncontact, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "RAW_BODY", value: request.rawBody, schema: s.optional(s.string()) }],
        },
      },
      {
        success: { kind: "json", schema: api1ListRecordResponseSchema },
        errorFactory: List.UpdateAContactByRecordIdError,
      },
      options,
    );
  }

  /**
   * Update optout list
   *
   * @remarks
   * Update or Merge to an existing optout list.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateOptoutList(
    request: List.UpdateOptoutListRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/1/list/optout"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => api1ListOptoutRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Update or merge a list
   *
   * @remarks
   * Update or Merge to an existing Act-On list.
   *
   * @returns 200
   *
   * @throws {@link List.UpdateOrMergeAListError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateOrMergeAList(
    request: List.UpdateOrMergeAListRequest,
    options?: RequestOptions,
  ): ApiPromise<Api1ListResponseUpdateOrMergeAList, List.UpdateOrMergeAListError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/1/list/{listid}"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "listid", value: request.listid, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => api1ListRequestUpdateOrMergeAListSchema)),
        },
      },
      {
        success: { kind: "json", schema: api1ListResponseUpdateOrMergeAListSchema },
        errorFactory: List.UpdateOrMergeAListError,
      },
      options,
    );
  }

  /**
   * Upsert a contact record by email
   *
   * @remarks
   * Update an existing record or insert a new contact record using the email address that you
   * specify using the following logic: If the email address exists in the list, only the first
   * record matching that email address is updated with the data you provide.
   *
   * If the email address is not already in the list, a new record is added.
   *
   * Please take note that this means that any duplicate records are NOT updated.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  upsertAContactRecordByEmail(
    request: List.UpsertAContactRecordByEmailRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/1/list/{listid}/record"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "listid", value: request.listid, schema: s.string() }],
        query: [{ name: "email", value: request.email, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "RAW_BODY", value: request.rawBody, schema: s.optional(s.string()) }],
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace List {
  export type AddAContactRequest = {
    /** Specify the list id */
    listid: string;
    /**
     * Use Example Value <p>"{\n \"EMAIL\": \"name@domain.com\",\n \"FIRSTNAME\": \"John\",\n
     * \"LASTNAME\": \"Smith\"\n}"</p>
     */
    rawBody?: string;
  };

  export class AddAContactError extends ApiError {
    declare readonly payload: Declared<"error400", unknown> | Undeclared;

    static readonly errors: ErrorDecoders<AddAContactError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type CreateANewListRequest = {
    body?: Api1ListRequest;
  };

  export type DeleteAContactRequest = {
    /** Specify the list id */
    listid: string;
    /** Specify the id of the record ("{listid}:{recordid}") */
    recordid: string;
  };

  export class DeleteAContactError extends ApiError {
    declare readonly payload:
      | Declared<"api1ListRecord400ErrorModel", Api1ListRecord400ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAContactError> = [
      {
        on: 400,
        kind: "api1ListRecord400ErrorModel",
        decode: { kind: "json", schema: api1ListRecord400ErrorModelSchema },
      },
    ];
  }

  export type DeleteAListRequest = {
    /** Specify the list ID */
    listid: string;
  };

  export type DeleteRecordsFromAListRequest = {
    /** Specift the list ID */
    listid: string;
    /** Up to 100 record ids in the format of l-0001:1,l-0001:2,l-0001:a */
    contactids?: string;
  };

  export type DownloadListRequest = {
    /** Specify the list id */
    listid: string;
    /** Specify the number of elements to fetch. (Maximum=1000) */
    count?: number;
    /** Specify the element offset to begin the fetch. @default 0 */
    offset?: number;
    /** Filter records modified before the specified date. Unix timestamps */
    modbefore?: string;
    /** Filter records modified after the specified date. Unix timestamps */
    modafter?: string;
    /** Filter records created before the specified date. Unix timestamps */
    createdbefore?: string;
    /** Filter records created after the specified date. Unix timestamps */
    createdafter?: string;
    /**
     * Using a semicolon as the delimiter specify the fields (URLEncoded Required) you would like
     * returned. <p>The query parameter "datequalifiers" cannot be used in conjunction with this
     * option.</p>
     */
    fields?: string;
    /**
     * A "true" values return the dates created and modified. These columns will be headed with the
     * names "created_date" and "modified_date". <p>The query parameter "fields" cannot be used in
     * conjunction with this option.</p>
     */
    datequalifiers?: string;
    /** Specify the desired response format. <p>("JSON", "CSV")</p> */
    responseformat?: string;
  };

  export type GetContactFromListBasedOnCookieIdOrEMailRequest = {
    /** Specify the List ID that contains the record */
    listid: string;
    /** Specify the email address of the record */
    email?: string;
    /** Specify the Cookie id */
    cookieid?: string;
  };

  export class GetContactFromListBasedOnCookieIdOrEMailError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<GetContactFromListBasedOnCookieIdOrEMailError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type GetContactHistoryAndScoreRequest = {
    /** Specify the list id */
    listid: string;
    /** Specify the record id. ("{listid}:{recordid}") */
    recordid: string;
  };

  export type GetContactRecordRequest = {
    /** Specify the list id */
    listid: string;
    /** Specify the record id ("{listid}:{recordid}") */
    recordid: string;
  };

  export class GetContactRecordError extends ApiError {
    declare readonly payload:
      | Declared<"api1ListRecord400ErrorModel", Api1ListRecord400ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContactRecordError> = [
      {
        on: 400,
        kind: "api1ListRecord400ErrorModel",
        decode: { kind: "json", schema: api1ListRecord400ErrorModelSchema },
      },
    ];
  }

  export type GetContactRecordIdBasedOnCookieValueRequest = {
    /** Specify the cookie id */
    cookie?: string;
  };

  export type GetHardBounceListRequest = {
    /** Specify the number of elements to fetch. (Maximum=1000) */
    count?: string;
    /** Specify the element offset to begin the fetch. @default "0" */
    offset?: string;
    /** Filter records created before the specified date. */
    createdbefore?: string;
    /** Filter records created after the specified date. */
    createdafter?: string;
  };

  export type GetListOfActOnAssetsRequest = {
    /**
     * Specify the type of assets to pull using one of the following values: "contact_list",
     * "header", "footer", "sender", "media", "pages", "custom_events", "template_message",
     * "draft_message", "landing_page", "sent_message", "triggered_message", "test_message",
     * "failed_message", "scheduled_message"
     */
    listingtype?: string;
    /** Specify the number of elements to fetch. (Maximum=1000) */
    count?: number;
    /** Specify the element offset to begin the fetch @default 0 */
    offset?: number;
  };

  export type GetListUploadStatusRequest = {
    /** Specify the "jobId" of the list being uploaded. */
    jobid: string;
  };

  export class GetListUploadStatusError extends ApiError {
    declare readonly payload:
      | Declared<"api1ListStatus400ErrorGetListUploadStatus", Api1ListStatus400ErrorGetListUploadStatus>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetListUploadStatusError> = [
      {
        on: 400,
        kind: "api1ListStatus400ErrorGetListUploadStatus",
        decode: { kind: "json", schema: api1ListStatus400ErrorGetListUploadStatusSchema },
      },
    ];
  }

  export type GetOptOutListRequest = {
    /** Specify the number of elements to fetch. (Maximum=1000) */
    count?: number;
    /** Specify the element offset to begin the fetch. @default 0 */
    offset?: number;
    /** Filter records created before the specified date. UNIX timestamp */
    createdbefore?: string;
    /** Filter records created after the specified date. UNIX timestamp */
    createdafter?: string;
  };

  export type GetRejectedRecordsFromAnUploadRequest = {
    /**
     * Use the name of the file in the response of the endpoint "Get List Upload Status" if there
     * were records to failed.
     */
    filename?: string;
  };

  export class GetRejectedRecordsFromAnUploadError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<GetRejectedRecordsFromAnUploadError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type GetSpamComplaintListRequest = {
    /** Specify the number of elements to fetch. (Maximum=1000) */
    count?: number;
    /** Specify the element offset to begin the fetch. @default 0 */
    offset?: number;
    /** Filter records created before the specified date. UNIX timestamp */
    createdbefore?: string;
    /** Filter records created after the specified date. UNIX timestamp */
    createdafter?: string;
  };

  export type RemoveOptOuts1Request = {
    body?: Api1ListOptinRequest;
  };

  export type UpdateAContactByRecordIdRequest = {
    /** Specify the list id */
    listid: string;
    /** Specify the record id ("{listid}:{recordid}") */
    recordid: string;
    /** Return the data of the updated contact in the response? <p>("Y"/"N")</p> */
    returncontact?: string;
    /**
     * Use Example Value :
     * <p>"{\"EMAIL\":\"name@domain.com\",\"FIRSTNAME\":\"Joe\",\"LASTNAME\":\"Joe\"}"</p>
     */
    rawBody?: string;
  };

  export class UpdateAContactByRecordIdError extends ApiError {
    declare readonly payload:
      | Declared<"api1ListRecord400ErrorModel", Api1ListRecord400ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAContactByRecordIdError> = [
      {
        on: 400,
        kind: "api1ListRecord400ErrorModel",
        decode: { kind: "json", schema: api1ListRecord400ErrorModelSchema },
      },
    ];
  }

  export type UpdateOptoutListRequest = {
    body?: Api1ListOptoutRequest;
  };

  export type UpdateOrMergeAListRequest = {
    listid: string;
    body?: Api1ListRequestUpdateOrMergeAList;
  };

  export class UpdateOrMergeAListError extends ApiError {
    declare readonly payload:
      | Declared<"api1ListResponseUpdateOrMergeAListOneOf", Api1ListResponseUpdateOrMergeAListOneOf>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateOrMergeAListError> = [
      {
        on: 400,
        kind: "api1ListResponseUpdateOrMergeAListOneOf",
        decode: { kind: "json", schema: api1ListResponseUpdateOrMergeAListOneOfSchema },
      },
    ];
  }

  export type UpsertAContactRecordByEmailRequest = {
    /** Specify the list id */
    listid: string;
    /** Specify the email address */
    email?: string;
    /**
     * Use Example Value:
     * <p>"{\"EMAIL\":\"name@domain.com\",\"FIRSTNAME\":\"John\",\"LASTNAME\":\"Joe\"}" </p>
     */
    rawBody?: string;
  };
}
