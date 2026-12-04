import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  api1MessageReportResponseGetMessageReportDrilldownSchema,
  type Api1MessageReportResponseGetMessageReportDrilldown,
} from "../models/api1-message-report-response-get-message-report-drilldown.js";
import {
  api1MessageReportResponseSchema,
  type Api1MessageReportResponse,
} from "../models/api1-message-report-response.js";
import {
  api1MessageReport400ErrorModelSchema,
  type Api1MessageReport400ErrorModel,
} from "../models/api1-message-report400-error-model.js";
import {
  api1MessageReport404ErrorGetMessageReportDrilldownSchema,
  type Api1MessageReport404ErrorGetMessageReportDrilldown,
} from "../models/api1-message-report404-error-get-message-report-drilldown.js";
import {
  api1MessageRequestUpdateTemplateOrDraftMessageSchema,
  type Api1MessageRequestUpdateTemplateOrDraftMessage,
} from "../models/api1-message-request-update-template-or-draft-message.js";
import { api1MessageRequestSchema, type Api1MessageRequest } from "../models/api1-message-request.js";
import { api1MessageResponseSchema, type Api1MessageResponse } from "../models/api1-message-response.js";
import {
  api1MessageSendRequestResendAMessageSchema,
  type Api1MessageSendRequestResendAMessage,
} from "../models/api1-message-send-request-resend-amessage.js";
import {
  api1MessageSendRequestSchema,
  type Api1MessageSendRequest,
} from "../models/api1-message-send-request.js";
import type { Servers } from "../servers.js";

export class Message {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add new template or draft message
   *
   * @remarks
   * Add a draft message or template message to your account.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addNewTemplateOrDraftMessage(
    request: Message.AddNewTemplateOrDraftMessageRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/1/message"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => api1MessageRequestSchema)),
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
   * Delete a message
   *
   * @remarks
   * Delete a specified message or template.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAMessage(
    request: Message.DeleteAMessageRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/1/message/{id}"),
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
   * Get message HTML contents
   *
   * @remarks
   * Get the HTML content of a Sent, Draft or Message Template
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMessageHtmlContents(
    request: Message.GetMessageHtmlContentsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/message/{id}/{recid}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "recid", value: request.recid, schema: s.string() },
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
   * Get message list
   *
   * @remarks
   * Use to retrieve a listing of emails by type.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMessageList(
    request: Message.GetMessageListRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Api1MessageResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/message?"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [
          { name: "type", value: request.type, schema: s.optional(s.string()) },
          { name: "count", value: request.count, schema: s.optional(s.string()) },
          { name: "offset", value: request.offset, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: api1MessageResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get message report
   *
   * @remarks
   * Get a report on the specified message.
   *
   * @returns 200
   *
   * @throws {@link Message.GetMessageReportError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMessageReport(
    request: Message.GetMessageReportRequest,
    options?: RequestOptions,
  ): ApiPromise<Api1MessageReportResponse, Message.GetMessageReportError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/message/{id}/report"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: api1MessageReportResponseSchema },
        errorFactory: Message.GetMessageReportError,
      },
      options,
    );
  }

  /**
   * Get message report by time period
   *
   * @remarks
   * Fetch the message rollup report from your account.
   *
   * @returns 200
   *
   * @throws {@link Message.GetMessageReportByTimePeriodError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMessageReportByTimePeriod(
    request: Message.GetMessageReportByTimePeriodRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, Message.GetMessageReportByTimePeriodError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/message/report"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [{ name: "period", value: request.period, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Message.GetMessageReportByTimePeriodError,
      },
      options,
    );
  }

  /**
   * Get message report drilldown
   *
   * @remarks
   * Get a drilldown report for a specific email message.
   *
   * @returns 200
   *
   * @throws {@link Message.GetMessageReportDrilldownError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMessageReportDrilldown(
    request: Message.GetMessageReportDrilldownRequest,
    options?: RequestOptions,
  ): ApiPromise<Api1MessageReportResponseGetMessageReportDrilldown, Message.GetMessageReportDrilldownError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/message/{id}/report/{drilldown}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "drilldown", value: request.drilldown, schema: s.string() },
        ],
        query: [
          { name: "count", value: request.count, schema: s.optional(s.string()) },
          { name: "offset", value: request.offset, schema: s.optional(s.string()) },
          { name: "responseformat", value: request.responseformat, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: api1MessageReportResponseGetMessageReportDrilldownSchema },
        errorFactory: Message.GetMessageReportDrilldownError,
      },
      options,
    );
  }

  /**
   * Resend a message
   *
   * @remarks
   * Update/resend the specified message.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resendAMessage(
    request: Message.ResendAMessageRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/1/message/{msgid}/send"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "msgid", value: request.msgid, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => api1MessageSendRequestResendAMessageSchema)),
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
   * Send a message
   *
   * @remarks
   * Send the specified message with a simple HTTP POST to the Email Campaign API.
   *
   * @returns 200
   *
   * @throws {@link Message.SendAMessageError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sendAMessage(
    request: Message.SendAMessageRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Message.SendAMessageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/1/message/{msgid}/send"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "msgid", value: request.msgid, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => api1MessageSendRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Message.SendAMessageError,
      },
      options,
    );
  }

  /**
   * Update template or draft message
   *
   * @remarks
   * Update an existing draft message or template in your account.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateTemplateOrDraftMessage(
    request: Message.UpdateTemplateOrDraftMessageRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/1/message/{id}"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => api1MessageRequestUpdateTemplateOrDraftMessageSchema)),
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

export namespace Message {
  export type AddNewTemplateOrDraftMessageRequest = {
    body?: Api1MessageRequest;
  };

  export type DeleteAMessageRequest = {
    /** Specify the ID of the message */
    id: string;
  };

  export type GetMessageHtmlContentsRequest = {
    /** Specify the ID of the message */
    id: string;
    /** To see the personalization of a specific record specify a recipient ID */
    recid: string;
  };

  export type GetMessageListRequest = {
    /**
     * Specify the type of message to return. <p>("DRAFT", "TEMPLATE", "SENT", "TRIGGERED",
     * "FAILED", "SCHEDULED")</p>
     */
    type?: string;
    /** Specify the number of elements to fetch. (Maximum=1000) */
    count?: string;
    /** Specify the element offset to begin the fetch. (Default=0) */
    offset?: string;
  };

  export type GetMessageReportRequest = {
    /** Specify the ID of the message */
    id: string;
  };

  export class GetMessageReportError extends ApiError {
    declare readonly payload:
      | Declared<"api1MessageReport400ErrorModel", Api1MessageReport400ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMessageReportError> = [
      {
        on: 400,
        kind: "api1MessageReport400ErrorModel",
        decode: { kind: "json", schema: api1MessageReport400ErrorModelSchema },
      },
    ];
  }

  export type GetMessageReportByTimePeriodRequest = {
    /** Specify the time period for the report. (Format: YYMM, eg. "1401") */
    period?: string;
  };

  export class GetMessageReportByTimePeriodError extends ApiError {
    declare readonly payload:
      | Declared<"api1MessageReport400ErrorModel", Api1MessageReport400ErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMessageReportByTimePeriodError> = [
      {
        on: 400,
        kind: "api1MessageReport400ErrorModel",
        decode: { kind: "json", schema: api1MessageReport400ErrorModelSchema },
      },
    ];
  }

  export type GetMessageReportDrilldownRequest = {
    /** Specify the ID of the message */
    id: string;
    /**
     * Specify the type to be returned. ("SENT", "SUPPRESSED", "OPENED", "CLICKED", "BOUNCED",
     * "OPT_OUT", "SPAM")
     */
    drilldown: string;
    /** Specify the number of elements to fetch. (Maximum=1000) */
    count?: string;
    /** Specify the element offset to begin the fetch. (Default=0) */
    offset?: string;
    /** Specify the desired response format. ("JSON", "CSV") */
    responseformat?: string;
  };

  export class GetMessageReportDrilldownError extends ApiError {
    declare readonly payload:
      | Declared<"api1MessageReport400ErrorModel", Api1MessageReport400ErrorModel>
      | Declared<
          "api1MessageReport404ErrorGetMessageReportDrilldown",
          Api1MessageReport404ErrorGetMessageReportDrilldown
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMessageReportDrilldownError> = [
      {
        on: 400,
        kind: "api1MessageReport400ErrorModel",
        decode: { kind: "json", schema: api1MessageReport400ErrorModelSchema },
      },
      {
        on: 404,
        kind: "api1MessageReport404ErrorGetMessageReportDrilldown",
        decode: { kind: "json", schema: api1MessageReport404ErrorGetMessageReportDrilldownSchema },
      },
    ];
  }

  export type ResendAMessageRequest = {
    /** Specify the ID of the previously sent message. */
    msgid: string;
    body?: Api1MessageSendRequestResendAMessage;
  };

  export type SendAMessageRequest = {
    /**
     * If custom set the value to "custom" otherwise specify the ID of the Draft, Template, or
     * Previously Sent Message.
     */
    msgid: string;
    body?: Api1MessageSendRequest;
  };

  export class SendAMessageError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<SendAMessageError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type UpdateTemplateOrDraftMessageRequest = {
    /** Specify the ID of the template or draft message */
    id: string;
    body?: Api1MessageRequestUpdateTemplateOrDraftMessage;
  };
}
