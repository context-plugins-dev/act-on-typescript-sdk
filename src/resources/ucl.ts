import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { createContactMethodSchema, type CreateContactMethod } from "../models/create-contact-method.js";
import { filterSchema, type Filter } from "../models/filter.js";
import {
  uclV2ContactByFieldsRequestSchema,
  type UclV2ContactByFieldsRequest,
} from "../models/ucl-v2-contact-by-fields-request.js";
import {
  uclV2ContactEmailRequestSchema,
  type UclV2ContactEmailRequest,
} from "../models/ucl-v2-contact-email-request.js";
import {
  uclV2ContactEmailsRequestSchema,
  type UclV2ContactEmailsRequest,
} from "../models/ucl-v2-contact-emails-request.js";
import {
  uclV2ContactExternalIdExternalIdRequestSchema,
  type UclV2ContactExternalIdExternalIdRequest,
} from "../models/ucl-v2-contact-external-id-external-id-request.js";
import {
  uclV2ContactIdRequestSchema,
  type UclV2ContactIdRequest,
} from "../models/ucl-v2-contact-id-request.js";
import {
  uclV2ContactIdsRequestSchema,
  type UclV2ContactIdsRequest,
} from "../models/ucl-v2-contact-ids-request.js";
import { uclV2ContactRequestSchema, type UclV2ContactRequest } from "../models/ucl-v2-contact-request.js";
import {
  uclV2ImportContactsRequestSchema,
  type UclV2ImportContactsRequest,
} from "../models/ucl-v2-import-contacts-request.js";
import {
  uclV2ImportContactsResponseSchema,
  type UclV2ImportContactsResponse,
} from "../models/ucl-v2-import-contacts-response.js";
import {
  uclV2ImportContacts400ErrorImportContactsSchema,
  type UclV2ImportContacts400ErrorImportContacts,
} from "../models/ucl-v2-import-contacts400-error-import-contacts.js";
import {
  uclV2ImportDefinitionRequestUpdateAnImportDefinitionSchema,
  type UclV2ImportDefinitionRequestUpdateAnImportDefinition,
} from "../models/ucl-v2-import-definition-request-update-an-import-definition.js";
import {
  uclV2ImportDefinitionRequestSchema,
  type UclV2ImportDefinitionRequest,
} from "../models/ucl-v2-import-definition-request.js";
import {
  uclV2ImportDefinitionResponseSchema,
  type UclV2ImportDefinitionResponse,
} from "../models/ucl-v2-import-definition-response.js";
import {
  uclV2ImportStatusResponseSchema,
  type UclV2ImportStatusResponse,
} from "../models/ucl-v2-import-status-response.js";
import {
  uclV2SchemaFieldRequestUpdateFielddefinitionSchema,
  type UclV2SchemaFieldRequestUpdateFielddefinition,
} from "../models/ucl-v2-schema-field-request-update-fielddefinition.js";
import {
  uclV2SchemaFieldRequestSchema,
  type UclV2SchemaFieldRequest,
} from "../models/ucl-v2-schema-field-request.js";
import {
  uclV2SegmentContactsRequestRemoveContactsFromDirectSelectSegmentSchema,
  type UclV2SegmentContactsRequestRemoveContactsFromDirectSelectSegment,
} from "../models/ucl-v2-segment-contacts-request-remove-contacts-from-direct-select-segment.js";
import {
  uclV2SegmentContactsRequestSchema,
  type UclV2SegmentContactsRequest,
} from "../models/ucl-v2-segment-contacts-request.js";
import {
  uclV2SegmentExternalIdContactsRequestSchema,
  type UclV2SegmentExternalIdContactsRequest,
} from "../models/ucl-v2-segment-external-id-contacts-request.js";
import {
  uclV2SegmentRequestUpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdatedSchema,
  type UclV2SegmentRequestUpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdated,
} from "../models/ucl-v2-segment-request-update-segment-if-its-adirect-select-segment-only-the-name-can-be-updated.js";
import { uclV2SegmentRequestSchema, type UclV2SegmentRequest } from "../models/ucl-v2-segment-request.js";
import { uclV2SegmentResponseSchema, type UclV2SegmentResponse } from "../models/ucl-v2-segment-response.js";
import {
  uclV2UclV2ImportContactsResponseSchema,
  type UclV2UclV2ImportContactsResponse,
} from "../models/ucl-v2-ucl-v2-import-contacts-response.js";
import {
  uclV2SchemaFieldResponseSchema,
  type UclV2SchemaFieldResponse,
} from "../models/unions/ucl-v2-schema-field-response.js";
import { UpsertContactPolicy, upsertContactPolicySchema } from "../models/upsert-contact-policy.js";
import type { Servers } from "../servers.js";

export class Ucl {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add a single contact to the Act-On Contacts List
   *
   * @returns 200
   *
   * @throws {@link Ucl.AddASingleContactToTheActOnContactsListError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addASingleContactToTheActOnContactsList(
    request: Ucl.AddASingleContactToTheActOnContactsListRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.AddASingleContactToTheActOnContactsListError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/contact/"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "accountId", value: request.accountId, schema: s.string() }],
        query: [
          {
            name: "createContactMethod",
            value: request.createContactMethod,
            schema: createContactMethodSchema,
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => uclV2ContactRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.AddASingleContactToTheActOnContactsListError,
      },
      options,
    );
  }

  /**
   * Add Contacts to a Direct Select Segment
   *
   * @returns 200
   *
   * @throws {@link Ucl.AddContactsToADirectSelectSegmentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addContactsToADirectSelectSegment(
    request: Ucl.AddContactsToADirectSelectSegmentRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.AddContactsToADirectSelectSegmentError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/segment/{segmentId}/contacts"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "segmentId", value: request.segmentId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => uclV2SegmentContactsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.AddContactsToADirectSelectSegmentError,
      },
      options,
    );
  }

  /**
   * Add Contacts to a Direct Select Segment By External id
   *
   * @returns 200
   *
   * @throws {@link Ucl.AddContactsToADirectSelectSegmentByExternalIdError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addContactsToADirectSelectSegmentByExternalId(
    request: Ucl.AddContactsToADirectSelectSegmentByExternalIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.AddContactsToADirectSelectSegmentByExternalIdError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/segment/{segmentId}/externalId/contacts"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "segmentId", value: request.segmentId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => uclV2SegmentExternalIdContactsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.AddContactsToADirectSelectSegmentByExternalIdError,
      },
      options,
    );
  }

  /**
   * Add Field
   *
   * @returns 200
   *
   * @throws {@link Ucl.AddFieldError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addField(
    request: Ucl.AddFieldRequest,
    options?: RequestOptions,
  ): ApiPromise<UclV2SchemaFieldResponse, Ucl.AddFieldError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/schema/field/"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "accountId", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => uclV2SchemaFieldRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: uclV2SchemaFieldResponseSchema },
        errorFactory: Ucl.AddFieldError,
      },
      options,
    );
  }

  /**
   * Create a segment
   *
   * @returns 200
   *
   * @throws {@link Ucl.CreateASegmentError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createASegment(
    request: Ucl.CreateASegmentRequest,
    options?: RequestOptions,
  ): ApiPromise<UclV2SegmentResponse, Ucl.CreateASegmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/segment/"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "accountId", value: request.accountId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => uclV2SegmentRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: uclV2SegmentResponseSchema },
        errorFactory: Ucl.CreateASegmentError,
      },
      options,
    );
  }

  /**
   * Create an Import Definition
   *
   * @returns 200
   *
   * @throws {@link Ucl.CreateAnImportDefinitionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAnImportDefinition(
    request: Ucl.CreateAnImportDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<UclV2ImportDefinitionResponse, Ucl.CreateAnImportDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/import/definition"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "accountId", value: request.accountId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => uclV2ImportDefinitionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: uclV2ImportDefinitionResponseSchema },
        errorFactory: Ucl.CreateAnImportDefinitionError,
      },
      options,
    );
  }

  /**
   * Delete contact in the Act-On Contacts List by email address
   *
   * @returns 200
   *
   * @throws {@link Ucl.DeleteContactInTheActOnContactsListByEmailAddressError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteContactInTheActOnContactsListByEmailAddress(
    request: Ucl.DeleteContactInTheActOnContactsListByEmailAddressRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.DeleteContactInTheActOnContactsListByEmailAddressError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/contact/email/{emailAddress}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "emailAddress", value: request.emailAddress, schema: s.string() },
        ],
        query: [
          {
            name: "deleteContactPolicy",
            value: request.deleteContactPolicy,
            schema: s.defaulted(s.string(), "OLDEST_CONTACT"),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.DeleteContactInTheActOnContactsListByEmailAddressError,
      },
      options,
    );
  }

  /**
   * Delete contact in the Act-On Contacts List by externalId and object type
   *
   * @returns 200
   *
   * @throws {@link Ucl.DeleteContactInTheActOnContactsListByExternalidAndObjectTypeError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteContactInTheActOnContactsListByExternalidAndObjectType(
    request: Ucl.DeleteContactInTheActOnContactsListByExternalidAndObjectTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<boolean, Ucl.DeleteContactInTheActOnContactsListByExternalidAndObjectTypeError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/ucl/v2/{accountId}/contact/externalId/{objectType}/{externalId}",
        ),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "externalId", value: request.externalId, schema: s.string() },
          { name: "objectType", value: request.objectType, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.boolean() },
        errorFactory: Ucl.DeleteContactInTheActOnContactsListByExternalidAndObjectTypeError,
      },
      options,
    );
  }

  /**
   * Delete contacts in the Act-On Contacts List by emails
   *
   * @returns 200
   *
   * @throws {@link Ucl.DeleteContactsInTheActOnContactsListByEmailsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteContactsInTheActOnContactsListByEmails(
    request: Ucl.DeleteContactsInTheActOnContactsListByEmailsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.DeleteContactsInTheActOnContactsListByEmailsError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/contact/emails"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "accountId", value: request.accountId, schema: s.string() }],
        query: [
          {
            name: "deleteContactPolicy",
            value: request.deleteContactPolicy,
            schema: s.defaulted(s.string(), "OLDEST_CONTACT"),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => uclV2ContactEmailsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.DeleteContactsInTheActOnContactsListByEmailsError,
      },
      options,
    );
  }

  /**
   * Delete contacts in the Act-On Contacts List by ids
   *
   * @returns 200
   *
   * @throws {@link Ucl.DeleteContactsInTheActOnContactsListByIdsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteContactsInTheActOnContactsListByIds(
    request: Ucl.DeleteContactsInTheActOnContactsListByIdsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.DeleteContactsInTheActOnContactsListByIdsError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/contact/ids"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "accountId", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => uclV2ContactIdsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.DeleteContactsInTheActOnContactsListByIdsError,
      },
      options,
    );
  }

  /**
   * Delete Field
   *
   * @returns 200
   *
   * @throws {@link Ucl.DeleteFieldError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteField(
    request: Ucl.DeleteFieldRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.DeleteFieldError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/schema/field/{fieldId}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "fieldId", value: request.fieldId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.DeleteFieldError,
      },
      options,
    );
  }

  /**
   * Delete Import Definition by Id
   *
   * @returns 200
   *
   * @throws {@link Ucl.DeleteImportDefinitionByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteImportDefinitionById(
    request: Ucl.DeleteImportDefinitionByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.DeleteImportDefinitionByIdError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/import/definition/{importDefinitionId}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "importDefinitionId", value: request.importDefinitionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.DeleteImportDefinitionByIdError,
      },
      options,
    );
  }

  /**
   * Delete Segment
   *
   * @returns 200
   *
   * @throws {@link Ucl.DeleteSegmentError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSegment(
    request: Ucl.DeleteSegmentRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.DeleteSegmentError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/segment/{segmentId}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "segmentId", value: request.segmentId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.DeleteSegmentError,
      },
      options,
    );
  }

  /**
   * Get all scores for a contact by email address
   *
   * @returns 200
   *
   * @throws {@link Ucl.GetAllScoresForAContactByEmailAddressError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAllScoresForAContactByEmailAddress(
    request: Ucl.GetAllScoresForAContactByEmailAddressRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.GetAllScoresForAContactByEmailAddressError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/contactReport/email/{emailAddress}/scores"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "emailAddress", value: request.emailAddress, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.GetAllScoresForAContactByEmailAddressError,
      },
      options,
    );
  }

  /**
   * Get all scores for a contact by externalId and object type
   *
   * @returns 200
   *
   * @throws {@link Ucl.GetAllScoresForAContactByExternalidAndObjectTypeError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAllScoresForAContactByExternalidAndObjectType(
    request: Ucl.GetAllScoresForAContactByExternalidAndObjectTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.GetAllScoresForAContactByExternalidAndObjectTypeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ucl/v2/{accountId}/contactReport/externalId/{objectType}/{externalId}/scores",
        ),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "externalId", value: request.externalId, schema: s.string() },
          { name: "objectType", value: request.objectType, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.GetAllScoresForAContactByExternalidAndObjectTypeError,
      },
      options,
    );
  }

  /**
   * Get all scores for a contact by id
   *
   * @returns 200
   *
   * @throws {@link Ucl.GetAllScoresForAContactByIdError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAllScoresForAContactById(
    request: Ucl.GetAllScoresForAContactByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.GetAllScoresForAContactByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/contactReport/id/{id}/scores"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.GetAllScoresForAContactByIdError,
      },
      options,
    );
  }

  /**
   * Get all segments that the contact belong by email address
   *
   * @returns 200
   *
   * @throws {@link Ucl.GetAllSegmentsThatTheContactBelongByEmailAddressError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAllSegmentsThatTheContactBelongByEmailAddress(
    request: Ucl.GetAllSegmentsThatTheContactBelongByEmailAddressRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.GetAllSegmentsThatTheContactBelongByEmailAddressError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/contactReport/email/{emailAddress}/segments"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "emailAddress", value: request.emailAddress, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.GetAllSegmentsThatTheContactBelongByEmailAddressError,
      },
      options,
    );
  }

  /**
   * Get all segments that the contact belong by externalId and object type
   *
   * @returns 200
   *
   * @throws {@link Ucl.GetAllSegmentsThatTheContactBelongByExternalidAndObjectTypeError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAllSegmentsThatTheContactBelongByExternalidAndObjectType(
    request: Ucl.GetAllSegmentsThatTheContactBelongByExternalidAndObjectTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Ucl.GetAllSegmentsThatTheContactBelongByExternalidAndObjectTypeError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ucl/v2/{accountId}/contactReport/externalId/{objectType}/{externalId}/segments",
        ),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "externalId", value: request.externalId, schema: s.string() },
          { name: "objectType", value: request.objectType, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.GetAllSegmentsThatTheContactBelongByExternalidAndObjectTypeError,
      },
      options,
    );
  }

  /**
   * Get all segments that the contact belong by id
   *
   * @returns 200
   *
   * @throws {@link Ucl.GetAllSegmentsThatTheContactBelongByIdError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAllSegmentsThatTheContactBelongById(
    request: Ucl.GetAllSegmentsThatTheContactBelongByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.GetAllSegmentsThatTheContactBelongByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/contactReport/id/{id}/segments"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.GetAllSegmentsThatTheContactBelongByIdError,
      },
      options,
    );
  }

  /**
   * Get contact history by email address
   *
   * @returns 200
   *
   * @throws {@link Ucl.GetContactHistoryByEmailAddressError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContactHistoryByEmailAddress(
    request: Ucl.GetContactHistoryByEmailAddressRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.GetContactHistoryByEmailAddressError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/contactReport/email/{emailAddress}/activity"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "emailAddress", value: request.emailAddress, schema: s.string() },
        ],
        query: [
          { name: "monthsOfPastData", value: request.monthsOfPastData, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.GetContactHistoryByEmailAddressError,
      },
      options,
    );
  }

  /**
   * Get contact history by externalId and object type
   *
   * @returns 200
   *
   * @throws {@link Ucl.GetContactHistoryByExternalidAndObjectTypeError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContactHistoryByExternalidAndObjectType(
    request: Ucl.GetContactHistoryByExternalidAndObjectTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.GetContactHistoryByExternalidAndObjectTypeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ucl/v2/{accountId}/contactReport/externalId/{objectType}/{externalId}/activity",
        ),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "externalId", value: request.externalId, schema: s.string() },
          { name: "objectType", value: request.objectType, schema: s.string() },
        ],
        query: [
          { name: "monthsOfPastData", value: request.monthsOfPastData, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.GetContactHistoryByExternalidAndObjectTypeError,
      },
      options,
    );
  }

  /**
   * Get contact history by id
   *
   * @returns 200
   *
   * @throws {@link Ucl.GetContactHistoryByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContactHistoryById(
    request: Ucl.GetContactHistoryByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.GetContactHistoryByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/contactReport/id/{id}/activity"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          { name: "monthsOfPastData", value: request.monthsOfPastData, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.GetContactHistoryByIdError,
      },
      options,
    );
  }

  /**
   * Get contact in the Act-On Contacts List by cookie id
   *
   * @returns 200
   *
   * @throws {@link Ucl.GetContactInTheActOnContactsListByCookieIdError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContactInTheActOnContactsListByCookieId(
    request: Ucl.GetContactInTheActOnContactsListByCookieIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.GetContactInTheActOnContactsListByCookieIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/contact/cookieId/{cookieId}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "cookieId", value: request.cookieId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.GetContactInTheActOnContactsListByCookieIdError,
      },
      options,
    );
  }

  /**
   * Get contact in the Act-On Contacts List by externalId and object type
   *
   * @returns 200
   *
   * @throws {@link Ucl.GetContactInTheActOnContactsListByExternalidAndObjectTypeError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContactInTheActOnContactsListByExternalidAndObjectType(
    request: Ucl.GetContactInTheActOnContactsListByExternalidAndObjectTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.GetContactInTheActOnContactsListByExternalidAndObjectTypeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/ucl/v2/{accountId}/contact/externalId/{objectType}/{externalId}",
        ),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "externalId", value: request.externalId, schema: s.string() },
          { name: "objectType", value: request.objectType, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.GetContactInTheActOnContactsListByExternalidAndObjectTypeError,
      },
      options,
    );
  }

  /**
   * Get contact in the Act-On Contacts List by id
   *
   * @returns 200
   *
   * @throws {@link Ucl.GetContactInTheActOnContactsListByIdError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContactInTheActOnContactsListById(
    request: Ucl.GetContactInTheActOnContactsListByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.GetContactInTheActOnContactsListByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/contact/id/{id}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.GetContactInTheActOnContactsListByIdError,
      },
      options,
    );
  }

  /**
   * Get Contacts from a Segment
   *
   * @returns 200
   *
   * @throws {@link Ucl.GetContactsFromASegmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContactsFromASegment(
    request: Ucl.GetContactsFromASegmentRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.GetContactsFromASegmentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/segment/{segmentId}/contacts"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "segmentId", value: request.segmentId, schema: s.string() },
        ],
        query: [
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 0) },
          { name: "pageSize", value: request.pageSize, schema: s.defaulted(s.int(), 50) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.GetContactsFromASegmentError,
      },
      options,
    );
  }

  /**
   * Get contacts from the Act-On Contacts List
   *
   * @returns 200
   *
   * @throws {@link Ucl.GetContactsFromTheActOnContactsListError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContactsFromTheActOnContactsList(
    request: Ucl.GetContactsFromTheActOnContactsListRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.GetContactsFromTheActOnContactsListError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/contact/"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "accountId", value: request.accountId, schema: s.string() }],
        query: [
          { name: "createdAfter", value: request.createdAfter, schema: s.optional(s.string()) },
          { name: "createdBefore", value: request.createdBefore, schema: s.optional(s.string()) },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 0) },
          { name: "pageSize", value: request.pageSize, schema: s.defaulted(s.int(), 50) },
          { name: "updatedAfter", value: request.updatedAfter, schema: s.optional(s.string()) },
          { name: "updatedBefore", value: request.updatedBefore, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.GetContactsFromTheActOnContactsListError,
      },
      options,
    );
  }

  /**
   * Get contacts from the Act-On Contacts List by email address
   *
   * @returns 200
   *
   * @throws {@link Ucl.GetContactsFromTheActOnContactsListByEmailAddressError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContactsFromTheActOnContactsListByEmailAddress(
    request: Ucl.GetContactsFromTheActOnContactsListByEmailAddressRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.GetContactsFromTheActOnContactsListByEmailAddressError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/contact/email/{emailAddress}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "emailAddress", value: request.emailAddress, schema: s.string() },
        ],
        query: [
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 0) },
          { name: "pageSize", value: request.pageSize, schema: s.defaulted(s.int(), 2) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.GetContactsFromTheActOnContactsListByEmailAddressError,
      },
      options,
    );
  }

  /**
   * Get contacts from the Act-On Contacts List specifying the fields to be returned
   *
   * @returns 200
   *
   * @throws {@link Ucl.GetContactsFromTheActOnContactsListSpecifyingTheFieldsToBeReturnedError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContactsFromTheActOnContactsListSpecifyingTheFieldsToBeReturned(
    request: Ucl.GetContactsFromTheActOnContactsListSpecifyingTheFieldsToBeReturnedRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Ucl.GetContactsFromTheActOnContactsListSpecifyingTheFieldsToBeReturnedError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/contact/byFields"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "accountId", value: request.accountId, schema: s.string() }],
        query: [
          { name: "createdAfter", value: request.createdAfter, schema: s.optional(s.string()) },
          { name: "createdBefore", value: request.createdBefore, schema: s.optional(s.string()) },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 0) },
          { name: "pageSize", value: request.pageSize, schema: s.defaulted(s.int(), 50) },
          { name: "updatedAfter", value: request.updatedAfter, schema: s.optional(s.string()) },
          { name: "updatedBefore", value: request.updatedBefore, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => uclV2ContactByFieldsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.GetContactsFromTheActOnContactsListSpecifyingTheFieldsToBeReturnedError,
      },
      options,
    );
  }

  /**
   * Get Import Definition by Id
   *
   * @returns 200
   *
   * @throws {@link Ucl.GetImportDefinitionByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getImportDefinitionById(
    request: Ucl.GetImportDefinitionByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.GetImportDefinitionByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/import/definition/{importDefinitionId}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "importDefinitionId", value: request.importDefinitionId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.GetImportDefinitionByIdError,
      },
      options,
    );
  }

  /**
   * Get Import Definitions
   *
   * @returns 200
   *
   * @throws {@link Ucl.GetImportDefinitionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getImportDefinitions(
    request: Ucl.GetImportDefinitionsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.GetImportDefinitionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/import/definition"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "accountId", value: request.accountId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.GetImportDefinitionsError,
      },
      options,
    );
  }

  /**
   * Get Import status
   *
   * @returns 200
   *
   * @throws {@link Ucl.GetImportStatusError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getImportStatus(
    request: Ucl.GetImportStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<UclV2ImportStatusResponse, Ucl.GetImportStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/import/status/{importId}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "importId", value: request.importId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: uclV2ImportStatusResponseSchema },
        errorFactory: Ucl.GetImportStatusError,
      },
      options,
    );
  }

  /**
   * Get Schema
   *
   * @returns 200
   *
   * @throws {@link Ucl.GetSchemaError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSchema(
    request: Ucl.GetSchemaRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.GetSchemaError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/schema/"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "accountId", value: request.accountId, schema: s.string() }],
        query: [
          { name: "skipHidden", value: request.skipHidden, schema: s.defaulted(s.boolean(), true) },
          { name: "skipReadOnly", value: request.skipReadOnly, schema: s.defaulted(s.boolean(), true) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.GetSchemaError,
      },
      options,
    );
  }

  /**
   * Get Segment by Id
   *
   * @returns 200
   *
   * @throws {@link Ucl.GetSegmentByIdError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSegmentById(
    request: Ucl.GetSegmentByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.GetSegmentByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/segment/{segmentId}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "segmentId", value: request.segmentId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.GetSegmentByIdError,
      },
      options,
    );
  }

  /**
   * Get Segments
   *
   * @returns 200
   *
   * @throws {@link Ucl.GetSegmentsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSegments(
    request: Ucl.GetSegmentsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.GetSegmentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/segment/"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "accountId", value: request.accountId, schema: s.string() }],
        query: [
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 0) },
          { name: "pageSize", value: request.pageSize, schema: s.defaulted(s.int(), 50) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.GetSegmentsError,
      },
      options,
    );
  }

  /**
   * Import Contacts
   *
   * @returns 200
   *
   * @throws {@link Ucl.ImportContactsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  importContacts(
    request: Ucl.ImportContactsRequest,
    options?: RequestOptions,
  ): ApiPromise<UclV2ImportContactsResponse, Ucl.ImportContactsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/import/contacts/{importDefinitionId}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.int() },
          { name: "importDefinitionId", value: request.importDefinitionId, schema: s.int() },
        ],
        query: [
          {
            name: "cleanupImportDefinition",
            value: request.cleanupImportDefinition,
            schema: s.defaulted(s.boolean(), false),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => uclV2ImportContactsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: uclV2ImportContactsResponseSchema },
        errorFactory: Ucl.ImportContactsError,
      },
      options,
    );
  }

  /**
   * Remove Contacts from Direct Select Segment
   *
   * @returns 200
   *
   * @throws {@link Ucl.RemoveContactsFromDirectSelectSegmentError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeContactsFromDirectSelectSegment(
    request: Ucl.RemoveContactsFromDirectSelectSegmentRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.RemoveContactsFromDirectSelectSegmentError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/segment/{segmentId}/contacts"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "segmentId", value: request.segmentId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => uclV2SegmentContactsRequestRemoveContactsFromDirectSelectSegmentSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.RemoveContactsFromDirectSelectSegmentError,
      },
      options,
    );
  }

  /**
   * Remove Contacts from Direct Select Segment by email
   *
   * @returns 200
   *
   * @throws {@link Ucl.RemoveContactsFromDirectSelectSegmentByEmailError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeContactsFromDirectSelectSegmentByEmail(
    request: Ucl.RemoveContactsFromDirectSelectSegmentByEmailRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.RemoveContactsFromDirectSelectSegmentByEmailError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/segment/{segmentId}/email/contact"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "segmentId", value: request.segmentId, schema: s.string() },
        ],
        query: [
          { name: "email", value: request.email, schema: s.string() },
          { name: "policy", value: request.policy, schema: s.defaulted(s.string(), "OLDEST_CONTACT") },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.RemoveContactsFromDirectSelectSegmentByEmailError,
      },
      options,
    );
  }

  /**
   * Remove Contacts from Direct Select Segment by external id
   *
   * @returns 200
   *
   * @throws {@link Ucl.RemoveContactsFromDirectSelectSegmentByExternalIdError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeContactsFromDirectSelectSegmentByExternalId(
    request: Ucl.RemoveContactsFromDirectSelectSegmentByExternalIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.RemoveContactsFromDirectSelectSegmentByExternalIdError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/segment/{segmentId}/externalId/contacts"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "segmentId", value: request.segmentId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => uclV2SegmentExternalIdContactsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.RemoveContactsFromDirectSelectSegmentByExternalIdError,
      },
      options,
    );
  }

  /**
   * Import Contacts
   *
   * @remarks
   * Create one or more users for an account. Each user is sent as an element in a JSON array.
   *
   * @returns 200
   *
   * @throws {@link Ucl.TestApiError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  testApi(
    request: Ucl.TestApiRequest,
    options?: RequestOptions,
  ): ApiPromise<UclV2UclV2ImportContactsResponse, Ucl.TestApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ucl/v2/ucl/v2/{accountId}/import/contacts/{importDefinitionId}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.int() },
          { name: "importDefinitionId", value: request.importDefinitionId, schema: s.int() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "RAW_BODY", value: request.rawBody, schema: s.optional(s.string()) },
            { name: "filter", value: request.filter, schema: s.optional(s.lazy(() => filterSchema)) },
          ],
        },
      },
      {
        success: { kind: "json", schema: uclV2UclV2ImportContactsResponseSchema },
        errorFactory: Ucl.TestApiError,
      },
      options,
    );
  }

  /**
   * Update an Import Definition
   *
   * @returns 200
   *
   * @throws {@link Ucl.UpdateAnImportDefinitionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAnImportDefinition(
    request: Ucl.UpdateAnImportDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.UpdateAnImportDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/import/definition/{importDefinitionId}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.int() },
          { name: "importDefinitionId", value: request.importDefinitionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => uclV2ImportDefinitionRequestUpdateAnImportDefinitionSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.UpdateAnImportDefinitionError,
      },
      options,
    );
  }

  /**
   * Update contact in the Act-On Contacts list by externalId & objectType, fallback…
   *
   * @returns 200
   *
   * @throws {@link
   * Ucl.UpdateContactInTheActOnContactsListByExternalidObjecttypeFallbackToEmailMatchError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateContactInTheActOnContactsListByExternalidObjecttypeFallbackToEmailMatch(
    request: Ucl.UpdateContactInTheActOnContactsListByExternalidObjecttypeFallbackToEmailMatchRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Ucl.UpdateContactInTheActOnContactsListByExternalidObjecttypeFallbackToEmailMatchError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/ucl/v2/{accountId}/contact/externalId/{objectType}/{externalId}",
        ),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "externalId", value: request.externalId, schema: s.string() },
          { name: "objectType", value: request.objectType, schema: s.string() },
        ],
        query: [
          {
            name: "upsertContactPolicy",
            value: request.upsertContactPolicy,
            schema: s.defaulted(upsertContactPolicySchema, UpsertContactPolicy.OldestContact),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => uclV2ContactExternalIdExternalIdRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.UpdateContactInTheActOnContactsListByExternalidObjecttypeFallbackToEmailMatchError,
      },
      options,
    );
  }

  /**
   * Update contact in the Act-On Contacts List by id
   *
   * @returns 200
   *
   * @throws {@link Ucl.UpdateContactInTheActOnContactsListByIdError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateContactInTheActOnContactsListById(
    request: Ucl.UpdateContactInTheActOnContactsListByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.UpdateContactInTheActOnContactsListByIdError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/contact/id/{id}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => uclV2ContactIdRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.UpdateContactInTheActOnContactsListByIdError,
      },
      options,
    );
  }

  /**
   * Update contacts in the Act-On Contacts List by email address
   *
   * @returns 200
   *
   * @throws {@link Ucl.UpdateContactsInTheActOnContactsListByEmailAddressError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateContactsInTheActOnContactsListByEmailAddress(
    request: Ucl.UpdateContactsInTheActOnContactsListByEmailAddressRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.UpdateContactsInTheActOnContactsListByEmailAddressError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/contact/email/{emailAddress}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "emailAddress", value: request.emailAddress, schema: s.string() },
        ],
        query: [
          {
            name: "upsertContactPolicy",
            value: request.upsertContactPolicy,
            schema: s.defaulted(upsertContactPolicySchema, UpsertContactPolicy.OldestContact),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => uclV2ContactEmailRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.UpdateContactsInTheActOnContactsListByEmailAddressError,
      },
      options,
    );
  }

  /**
   * Update FieldDefinition
   *
   * @returns 200
   *
   * @throws {@link Ucl.UpdateFielddefinitionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateFielddefinition(
    request: Ucl.UpdateFielddefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Ucl.UpdateFielddefinitionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/schema/field/{fieldId}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "fieldId", value: request.fieldId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => uclV2SchemaFieldRequestUpdateFielddefinitionSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.UpdateFielddefinitionError,
      },
      options,
    );
  }

  /**
   * Update Segment. If it's a Direct Select Segment, only the name can be updated
   *
   * @returns 200
   *
   * @throws {@link Ucl.UpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdatedError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdated(
    request: Ucl.UpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdatedRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Ucl.UpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdatedError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/ucl/v2/{accountId}/segment/{segmentId}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountId", value: request.accountId, schema: s.string() },
          { name: "segmentId", value: request.segmentId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() =>
              uclV2SegmentRequestUpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdatedSchema,
            ),
          ),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ucl.UpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdatedError,
      },
      options,
    );
  }
}

export namespace Ucl {
  export type AddASingleContactToTheActOnContactsListRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The method used for creating a new contact */
    createContactMethod: CreateContactMethod;
    body?: UclV2ContactRequest;
  };

  export class AddASingleContactToTheActOnContactsListError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error406", unknown>
      | Declared<"error409", unknown>
      | Declared<"error415", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddASingleContactToTheActOnContactsListError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 406, kind: "error406", decode: { kind: "json", schema: s.unknown() } },
      { on: 409, kind: "error409", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type AddContactsToADirectSelectSegmentRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The Act-On segment Id for this request */
    segmentId: string;
    body?: UclV2SegmentContactsRequest;
  };

  export class AddContactsToADirectSelectSegmentError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error415", unknown>
      | Declared<"error500", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddContactsToADirectSelectSegmentError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
      { on: 500, kind: "error500", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type AddContactsToADirectSelectSegmentByExternalIdRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The Act-On segment Id for this request */
    segmentId: string;
    body?: UclV2SegmentExternalIdContactsRequest;
  };

  export class AddContactsToADirectSelectSegmentByExternalIdError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error415", unknown>
      | Declared<"error500", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddContactsToADirectSelectSegmentByExternalIdError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
      { on: 500, kind: "error500", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type AddFieldRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    body?: UclV2SchemaFieldRequest;
  };

  export class AddFieldError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error415", unknown>
      | Declared<"error500", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddFieldError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
      { on: 500, kind: "error500", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type CreateASegmentRequest = {
    /** The Act-On account Id for this request */
    accountId: number;
    body?: UclV2SegmentRequest;
  };

  export class CreateASegmentError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error409", unknown>
      | Declared<"error415", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateASegmentError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 409, kind: "error409", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type CreateAnImportDefinitionRequest = {
    /** The Act-On account Id for this request */
    accountId: number;
    body?: UclV2ImportDefinitionRequest;
  };

  export class CreateAnImportDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error401", unknown>
      | Declared<"error415", unknown>
      | Declared<"error500", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAnImportDefinitionError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
      { on: 500, kind: "error500", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteContactInTheActOnContactsListByEmailAddressRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The email address of the contact to delete */
    emailAddress: string;
    /** The policy to delete the contact @default "OLDEST_CONTACT" */
    deleteContactPolicy?: string;
  };

  export class DeleteContactInTheActOnContactsListByEmailAddressError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error404", unknown>
      | Declared<"error406", unknown>
      | Declared<"error500", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteContactInTheActOnContactsListByEmailAddressError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
      { on: 406, kind: "error406", decode: { kind: "json", schema: s.unknown() } },
      { on: 500, kind: "error500", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteContactInTheActOnContactsListByExternalidAndObjectTypeRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The externalId of the contact to delete */
    externalId: string;
    /** The object type of the contact to delete */
    objectType: string;
  };

  export class DeleteContactInTheActOnContactsListByExternalidAndObjectTypeError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error404", unknown>
      | Declared<"error406", unknown>
      | Declared<"error500", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteContactInTheActOnContactsListByExternalidAndObjectTypeError> =
      [
        { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
        { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
        { on: 406, kind: "error406", decode: { kind: "json", schema: s.unknown() } },
        { on: 500, kind: "error500", decode: { kind: "json", schema: s.unknown() } },
      ];
  }

  export type DeleteContactsInTheActOnContactsListByEmailsRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The policy to delete the contacts @default "OLDEST_CONTACT" */
    deleteContactPolicy?: string;
    body?: UclV2ContactEmailsRequest;
  };

  export class DeleteContactsInTheActOnContactsListByEmailsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error406", unknown>
      | Declared<"error500", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteContactsInTheActOnContactsListByEmailsError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 406, kind: "error406", decode: { kind: "json", schema: s.unknown() } },
      { on: 500, kind: "error500", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteContactsInTheActOnContactsListByIdsRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    body?: UclV2ContactIdsRequest;
  };

  export class DeleteContactsInTheActOnContactsListByIdsError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteContactsInTheActOnContactsListByIdsError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type DeleteFieldRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The fieldId of the field to delete */
    fieldId: string;
  };

  export class DeleteFieldError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error415", unknown>
      | Declared<"error500", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFieldError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
      { on: 500, kind: "error500", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteImportDefinitionByIdRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The Id of the import definition to delete */
    importDefinitionId: string;
  };

  export class DeleteImportDefinitionByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error401", unknown>
      | Declared<"error415", unknown>
      | Declared<"error500", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteImportDefinitionByIdError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
      { on: 500, kind: "error500", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type DeleteSegmentRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The Act-On segment Id for this request */
    segmentId: string;
  };

  export class DeleteSegmentError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error403", unknown>
      | Declared<"error404", unknown>
      | Declared<"error415", unknown>
      | Declared<"error500", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSegmentError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 403, kind: "error403", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
      { on: 500, kind: "error500", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetAllScoresForAContactByEmailAddressRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The email address of the contact to retrieve the score cards */
    emailAddress: string;
  };

  export class GetAllScoresForAContactByEmailAddressError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error404", unknown>
      | Declared<"error415", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAllScoresForAContactByEmailAddressError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetAllScoresForAContactByExternalidAndObjectTypeRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The externalId of the contact to retrieve the score cards */
    externalId: string;
    /** The objectType of the contact to retrieve the score cards */
    objectType: string;
  };

  export class GetAllScoresForAContactByExternalidAndObjectTypeError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error404", unknown>
      | Declared<"error415", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAllScoresForAContactByExternalidAndObjectTypeError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetAllScoresForAContactByIdRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The id of the contact to retrieve the score cards */
    id: string;
  };

  export class GetAllScoresForAContactByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error404", unknown>
      | Declared<"error415", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAllScoresForAContactByIdError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetAllSegmentsThatTheContactBelongByEmailAddressRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The email address of the contact to find the segments it belongs */
    emailAddress: string;
  };

  export class GetAllSegmentsThatTheContactBelongByEmailAddressError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error404", unknown>
      | Declared<"error415", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAllSegmentsThatTheContactBelongByEmailAddressError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetAllSegmentsThatTheContactBelongByExternalidAndObjectTypeRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The externalId of the contact to find the segments it belongs */
    externalId: string;
    /** The objectType of the contact to find the segments it belongs */
    objectType: string;
  };

  export class GetAllSegmentsThatTheContactBelongByExternalidAndObjectTypeError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error404", unknown>
      | Declared<"error415", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAllSegmentsThatTheContactBelongByExternalidAndObjectTypeError> =
      [
        { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
        { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
        { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
      ];
  }

  export type GetAllSegmentsThatTheContactBelongByIdRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The id of the contact to find the segments it belongs */
    id: string;
  };

  export class GetAllSegmentsThatTheContactBelongByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error404", unknown>
      | Declared<"error415", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAllSegmentsThatTheContactBelongByIdError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetContactHistoryByEmailAddressRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The email address of the contact to retrieve the timeline data */
    emailAddress: string;
    /** The number of past months of data to retrieve the activities */
    monthsOfPastData?: string;
  };

  export class GetContactHistoryByEmailAddressError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error404", unknown>
      | Declared<"error415", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContactHistoryByEmailAddressError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetContactHistoryByExternalidAndObjectTypeRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The externalId of the contact to retrieve the timeline data */
    externalId: string;
    /** The objectType of the contact to retrieve the timeline data */
    objectType: string;
    /** The number of past months of data to retrieve the activities */
    monthsOfPastData?: string;
  };

  export class GetContactHistoryByExternalidAndObjectTypeError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error404", unknown>
      | Declared<"error415", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContactHistoryByExternalidAndObjectTypeError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetContactHistoryByIdRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The id of the contact to retrieve the timeline data */
    id: string;
    /** The number of past months of data to retrieve the activities */
    monthsOfPastData?: string;
  };

  export class GetContactHistoryByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error404", unknown>
      | Declared<"error415", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContactHistoryByIdError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetContactInTheActOnContactsListByCookieIdRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The cookieId of the contact to retrieve */
    cookieId: string;
  };

  export class GetContactInTheActOnContactsListByCookieIdError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error404", unknown>
      | Declared<"error415", unknown>
      | Declared<"error500", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContactInTheActOnContactsListByCookieIdError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
      { on: 500, kind: "error500", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetContactInTheActOnContactsListByExternalidAndObjectTypeRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The externalId of the contact to retrieve */
    externalId: string;
    /** The object type of the contact to retrieve */
    objectType: string;
  };

  export class GetContactInTheActOnContactsListByExternalidAndObjectTypeError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error404", unknown>
      | Declared<"error406", unknown>
      | Declared<"error415", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContactInTheActOnContactsListByExternalidAndObjectTypeError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
      { on: 406, kind: "error406", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetContactInTheActOnContactsListByIdRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The id of the contact to retrieve */
    id: string;
  };

  export class GetContactInTheActOnContactsListByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error404", unknown>
      | Declared<"error406", unknown>
      | Declared<"error415", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContactInTheActOnContactsListByIdError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
      { on: 406, kind: "error406", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetContactsFromASegmentRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The Act-On segment Id for this request */
    segmentId: string;
    /** The page number to return @default 0 */
    page?: number;
    /** The number of results to return per page @default 50 */
    pageSize?: number;
  };

  export class GetContactsFromASegmentError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error404", unknown>
      | Declared<"error415", unknown>
      | Declared<"error500", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContactsFromASegmentError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
      { on: 500, kind: "error500", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetContactsFromTheActOnContactsListRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /**
     * Optional filter for retrieving records created after the specified timestamp in seconds
     * <p>Use Example Value: Unix Timestamp in seconds</p>
     */
    createdAfter?: string;
    /**
     * Optional filter for retrieving records created before the specified timestamp in seconds
     * <p>Use Example Value: Unix Timestamp in seconds</p>
     */
    createdBefore?: string;
    /** The page number to retrieve @default 0 */
    page?: number;
    /** The number of records to retrieve per page @default 50 */
    pageSize?: number;
    /**
     * Optional filter for retrieving records updated after the specified timestamp in seconds
     * <p>Use Example Value: Unix Timestamp in seconds</p>
     */
    updatedAfter?: string;
    /**
     * Optional filter for retrieving records updated before the specified timestamp in seconds
     * <p>Use Example Value: Unix Timestamp in seconds</p>
     */
    updatedBefore?: string;
  };

  export class GetContactsFromTheActOnContactsListError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error406", unknown>
      | Declared<"error415", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContactsFromTheActOnContactsListError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 406, kind: "error406", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetContactsFromTheActOnContactsListByEmailAddressRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The email address of the contact to retrieve */
    emailAddress: string;
    /** The page number to retrieve @default 0 */
    page?: number;
    /** The number of records to retrieve per page @default 2 */
    pageSize?: number;
  };

  export class GetContactsFromTheActOnContactsListByEmailAddressError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error406", unknown>
      | Declared<"error415", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContactsFromTheActOnContactsListByEmailAddressError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 406, kind: "error406", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetContactsFromTheActOnContactsListSpecifyingTheFieldsToBeReturnedRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /**
     * Optional filter for retrieving records created after the specified timestamp in seconds
     * <p>Use example value: Unix Timestamp in seconds</p>
     */
    createdAfter?: string;
    /** Optional filter for retrieving records created before the specified timestamp in seconds */
    createdBefore?: string;
    /** The page number to retrieve @default 0 */
    page?: number;
    /** The number of records to retrieve per page @default 50 */
    pageSize?: number;
    /**
     * Optional filter for retrieving records updated after the specified timestamp in seconds
     * <p>Use example value: Unix Timestamp in seconds</p>
     */
    updatedAfter?: string;
    /**
     * Optional filter for retrieving records updated before the specified timestamp in seconds
     * <p>Use example value: Unix Timestamp in seconds</p>
     */
    updatedBefore?: string;
    body?: UclV2ContactByFieldsRequest;
  };

  export class GetContactsFromTheActOnContactsListSpecifyingTheFieldsToBeReturnedError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<GetContactsFromTheActOnContactsListSpecifyingTheFieldsToBeReturnedError> =
      [{ on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } }];
  }

  export type GetImportDefinitionByIdRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The Id of the import definition to retrieve */
    importDefinitionId: string;
  };

  export class GetImportDefinitionByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error401", unknown>
      | Declared<"error404", unknown>
      | Declared<"error415", unknown>
      | Declared<"error500", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetImportDefinitionByIdError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
      { on: 500, kind: "error500", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetImportDefinitionsRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
  };

  export class GetImportDefinitionsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error401", unknown>
      | Declared<"error415", unknown>
      | Declared<"error500", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetImportDefinitionsError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
      { on: 500, kind: "error500", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetImportStatusRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The Id of the import to retrieve */
    importId: string;
  };

  export class GetImportStatusError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error401", unknown>
      | Declared<"error415", unknown>
      | Declared<"error500", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetImportStatusError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
      { on: 500, kind: "error500", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetSchemaRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** If hidden columns should be included in the response @default true */
    skipHidden?: boolean;
    /** If read-only columns should be included in the response @default true */
    skipReadOnly?: boolean;
  };

  export class GetSchemaError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error415", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSchemaError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetSegmentByIdRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The Act-On segment Id for this request */
    segmentId: string;
  };

  export class GetSegmentByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error404", unknown>
      | Declared<"error415", unknown>
      | Declared<"error500", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSegmentByIdError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
      { on: 500, kind: "error500", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type GetSegmentsRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The page number to retrieve @default 0 */
    page?: number;
    /** The number of results to return per page @default 50 */
    pageSize?: number;
  };

  export class GetSegmentsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error415", unknown>
      | Declared<"error500", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSegmentsError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
      { on: 500, kind: "error500", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type ImportContactsRequest = {
    /** accountId */
    accountId: number;
    /** The id of the import definition */
    importDefinitionId: number;
    /** Whether to delete the import definition after the import @default false */
    cleanupImportDefinition?: boolean;
    body?: UclV2ImportContactsRequest;
  };

  export class ImportContactsError extends ApiError {
    declare readonly payload:
      | Declared<"uclV2ImportContacts400ErrorImportContacts", UclV2ImportContacts400ErrorImportContacts>
      | Declared<"error401", unknown>
      | Declared<"error403", unknown>
      | Declared<"error413", unknown>
      | Declared<"error415", unknown>
      | Declared<"error500", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ImportContactsError> = [
      {
        on: 400,
        kind: "uclV2ImportContacts400ErrorImportContacts",
        decode: { kind: "json", schema: uclV2ImportContacts400ErrorImportContactsSchema },
      },
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.unknown() } },
      { on: 403, kind: "error403", decode: { kind: "json", schema: s.unknown() } },
      { on: 413, kind: "error413", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
      { on: 500, kind: "error500", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type RemoveContactsFromDirectSelectSegmentRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The Act-On segment Id for this request */
    segmentId: string;
    body?: UclV2SegmentContactsRequestRemoveContactsFromDirectSelectSegment;
  };

  export class RemoveContactsFromDirectSelectSegmentError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error415", unknown>
      | Declared<"error500", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveContactsFromDirectSelectSegmentError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
      { on: 500, kind: "error500", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type RemoveContactsFromDirectSelectSegmentByEmailRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The Act-On segment Id for this request */
    segmentId: string;
    /** The contact email for this request */
    email: string;
    /** The policy for this request @default "OLDEST_CONTACT" */
    policy?: string;
  };

  export class RemoveContactsFromDirectSelectSegmentByEmailError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error404", unknown>
      | Declared<"error415", unknown>
      | Declared<"error500", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveContactsFromDirectSelectSegmentByEmailError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
      { on: 500, kind: "error500", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type RemoveContactsFromDirectSelectSegmentByExternalIdRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The Act-On segment Id for this request */
    segmentId: string;
    body?: UclV2SegmentExternalIdContactsRequest;
  };

  export class RemoveContactsFromDirectSelectSegmentByExternalIdError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error415", unknown>
      | Declared<"error500", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveContactsFromDirectSelectSegmentByExternalIdError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
      { on: 500, kind: "error500", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type TestApiRequest = {
    accountId: number;
    importDefinitionId: number;
    /**
     * JSON object with the following required keys: userType, email, firstName, lastName, password.
     */
    rawBody?: string;
    filter?: Filter;
  };

  export class TestApiError extends ApiError {
    declare readonly payload: Declared<"error400", unknown> | Undeclared;

    static readonly errors: ErrorDecoders<TestApiError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateAnImportDefinitionRequest = {
    /** The Act-On account Id for this request */
    accountId: number;
    /** The Id of the import definition to update */
    importDefinitionId: string;
    body?: UclV2ImportDefinitionRequestUpdateAnImportDefinition;
  };

  export class UpdateAnImportDefinitionError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAnImportDefinitionError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export type UpdateContactInTheActOnContactsListByExternalidObjecttypeFallbackToEmailMatchRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The externalId of the contact to update */
    externalId: string;
    /** The object type of the contact to update */
    objectType: string;
    /** The policy to update the contacts @default UpsertContactPolicy.OldestContact */
    upsertContactPolicy?: UpsertContactPolicy;
    body?: UclV2ContactExternalIdExternalIdRequest;
  };

  export class UpdateContactInTheActOnContactsListByExternalidObjecttypeFallbackToEmailMatchError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error406", unknown>
      | Declared<"error415", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContactInTheActOnContactsListByExternalidObjecttypeFallbackToEmailMatchError> =
      [
        { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
        { on: 406, kind: "error406", decode: { kind: "json", schema: s.unknown() } },
        { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
      ];
  }

  export type UpdateContactInTheActOnContactsListByIdRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The id of the contact to update */
    id: string;
    body?: UclV2ContactIdRequest;
  };

  export class UpdateContactInTheActOnContactsListByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error404", unknown>
      | Declared<"error406", unknown>
      | Declared<"error415", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContactInTheActOnContactsListByIdError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
      { on: 406, kind: "error406", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateContactsInTheActOnContactsListByEmailAddressRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The email address of the contact to update */
    emailAddress: string;
    /** The policy to update the contacts @default UpsertContactPolicy.OldestContact */
    upsertContactPolicy?: UpsertContactPolicy;
    body?: UclV2ContactEmailRequest;
  };

  export class UpdateContactsInTheActOnContactsListByEmailAddressError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error406", unknown>
      | Declared<"error415", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContactsInTheActOnContactsListByEmailAddressError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 406, kind: "error406", decode: { kind: "json", schema: s.unknown() } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateFielddefinitionRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The fieldId of the field to update */
    fieldId: string;
    body?: UclV2SchemaFieldRequestUpdateFielddefinition;
  };

  export class UpdateFielddefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error415", unknown>
      | Declared<"error500", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFielddefinitionError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
      { on: 500, kind: "error500", decode: { kind: "json", schema: s.unknown() } },
    ];
  }

  export type UpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdatedRequest = {
    /** The Act-On account Id for this request */
    accountId: string;
    /** The Act-On segment Id for this request */
    segmentId: string;
    body?: UclV2SegmentRequestUpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdated;
  };

  export class UpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdatedError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Record<string, unknown>>
      | Declared<"error403", unknown>
      | Declared<"error404", unknown>
      | Declared<"error415", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdatedError> =
      [
        { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
        { on: 403, kind: "error403", decode: { kind: "json", schema: s.unknown() } },
        { on: 404, kind: "error404", decode: { kind: "json", schema: s.unknown() } },
        { on: 415, kind: "error415", decode: { kind: "json", schema: s.unknown() } },
      ];
  }
}
