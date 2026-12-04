import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  api1LogoRequestUpdateALogoSchema,
  type Api1LogoRequestUpdateALogo,
} from "../models/api1-logo-request-update-alogo.js";
import { api1LogoRequestSchema, type Api1LogoRequest } from "../models/api1-logo-request.js";
import {
  api1LogoResponseDeleteALogoSchema,
  type Api1LogoResponseDeleteALogo,
} from "../models/api1-logo-response-delete-alogo.js";
import {
  api1LogoResponseGetALogoSchema,
  type Api1LogoResponseGetALogo,
} from "../models/api1-logo-response-get-alogo.js";
import {
  api1LogoResponseWithStatusSchema,
  type Api1LogoResponseWithStatus,
} from "../models/api1-logo-response-with-status.js";
import { api1LogoResponseSchema, type Api1LogoResponse } from "../models/api1-logo-response.js";
import {
  api1Logo400ErrorModelSchema,
  type Api1Logo400ErrorModel,
} from "../models/api1-logo400-error-model.js";
import {
  api1Logo404ErrorModelSchema,
  type Api1Logo404ErrorModel,
} from "../models/api1-logo404-error-model.js";
import {
  api1Logo422ErrorAddALogoSchema,
  type Api1Logo422ErrorAddALogo,
} from "../models/api1-logo422-error-add-alogo.js";
import type { Servers } from "../servers.js";

export class Logo {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add a logo
   *
   * @remarks
   * Add a logo image file or URL to your account.
   *
   * @returns 200
   *
   * @throws {@link Logo.AddALogoError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addALogo(
    request: Logo.AddALogoRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Api1LogoResponseWithStatus, Logo.AddALogoError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/1/logo"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => api1LogoRequestSchema)) },
      },
      {
        success: { kind: "json", schema: api1LogoResponseWithStatusSchema },
        errorFactory: Logo.AddALogoError,
      },
      options,
    );
  }

  /**
   * Delete a logo
   *
   * @remarks
   * Delete the specified logo from your account.
   *
   * @returns 200
   *
   * @throws {@link Logo.DeleteALogoError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteALogo(
    request: Logo.DeleteALogoRequest,
    options?: RequestOptions,
  ): ApiPromise<Api1LogoResponseDeleteALogo, Logo.DeleteALogoError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/1/logo/{id}"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: api1LogoResponseDeleteALogoSchema },
        errorFactory: Logo.DeleteALogoError,
      },
      options,
    );
  }

  /**
   * Get a logo
   *
   * @remarks
   * Gets the specified logo from your account.
   *
   * @returns 200
   *
   * @throws {@link Logo.GetALogoError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getALogo(
    request: Logo.GetALogoRequest,
    options?: RequestOptions,
  ): ApiPromise<Api1LogoResponseGetALogo, Logo.GetALogoError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/logo/{id}"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: api1LogoResponseGetALogoSchema },
        errorFactory: Logo.GetALogoError,
      },
      options,
    );
  }

  /**
   * Get logo list
   *
   * @remarks
   * Get a list of the logos in the account.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLogoList(options?: RequestOptions): ApiPromise<Api1LogoResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/logo"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: api1LogoResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Update a logo
   *
   * @remarks
   * Updates the information for an existing logo in your logo repository.
   *
   * @returns 200
   *
   * @throws {@link Logo.UpdateALogoError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateALogo(
    request: Logo.UpdateALogoRequest,
    options?: RequestOptions,
  ): ApiPromise<Api1LogoResponseWithStatus, Logo.UpdateALogoError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/1/logo/{id}"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => api1LogoRequestUpdateALogoSchema)),
        },
      },
      {
        success: { kind: "json", schema: api1LogoResponseWithStatusSchema },
        errorFactory: Logo.UpdateALogoError,
      },
      options,
    );
  }
}

export namespace Logo {
  export type AddALogoRequest = {
    body?: Api1LogoRequest;
  };

  export class AddALogoError extends ApiError {
    declare readonly payload:
      | Declared<"api1Logo400ErrorModel", Api1Logo400ErrorModel>
      | Declared<"api1Logo422ErrorAddALogo", Api1Logo422ErrorAddALogo>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddALogoError> = [
      {
        on: 400,
        kind: "api1Logo400ErrorModel",
        decode: { kind: "json", schema: api1Logo400ErrorModelSchema },
      },
      {
        on: 422,
        kind: "api1Logo422ErrorAddALogo",
        decode: { kind: "json", schema: api1Logo422ErrorAddALogoSchema },
      },
    ];
  }

  export type DeleteALogoRequest = {
    /** Specify the ID of the logo */
    id: string;
  };

  export class DeleteALogoError extends ApiError {
    declare readonly payload: Declared<"api1Logo404ErrorModel", Api1Logo404ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteALogoError> = [
      {
        on: 404,
        kind: "api1Logo404ErrorModel",
        decode: { kind: "json", schema: api1Logo404ErrorModelSchema },
      },
    ];
  }

  export type GetALogoRequest = {
    /** Specify the ID of the logo */
    id: string;
  };

  export class GetALogoError extends ApiError {
    declare readonly payload: Declared<"api1Logo404ErrorModel", Api1Logo404ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<GetALogoError> = [
      {
        on: 404,
        kind: "api1Logo404ErrorModel",
        decode: { kind: "json", schema: api1Logo404ErrorModelSchema },
      },
    ];
  }

  export type UpdateALogoRequest = {
    /** Specify the ID of the logo */
    id: string;
    body?: Api1LogoRequestUpdateALogo;
  };

  export class UpdateALogoError extends ApiError {
    declare readonly payload: Declared<"api1Logo400ErrorModel", Api1Logo400ErrorModel> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateALogoError> = [
      {
        on: 400,
        kind: "api1Logo400ErrorModel",
        decode: { kind: "json", schema: api1Logo400ErrorModelSchema },
      },
    ];
  }
}
