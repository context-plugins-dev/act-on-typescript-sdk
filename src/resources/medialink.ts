import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { api1MedialinkRequestSchema, type Api1MedialinkRequest } from "../models/api1-medialink-request.js";
import {
  api1Medialink400ErrorAddAMediaLinkSchema,
  type Api1Medialink400ErrorAddAMediaLink,
} from "../models/api1-medialink400-error-add-amedia-link.js";
import type { Servers } from "../servers.js";

export class Medialink {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add a media link
   *
   * @remarks
   * Add a new URL as a trackable link in your media library. NOTE: This is a
   * "x-www-form-urlencoded" post
   *
   * @returns 200
   *
   * @throws {@link Medialink.AddAMediaLinkError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addAMediaLink(
    request: Medialink.AddAMediaLinkRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, Medialink.AddAMediaLinkError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/1/medialink"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => api1MedialinkRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Medialink.AddAMediaLinkError,
      },
      options,
    );
  }
}

export namespace Medialink {
  export type AddAMediaLinkRequest = {
    body?: Api1MedialinkRequest;
  };

  export class AddAMediaLinkError extends ApiError {
    declare readonly payload:
      | Declared<"api1Medialink400ErrorAddAMediaLink", Api1Medialink400ErrorAddAMediaLink>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddAMediaLinkError> = [
      {
        on: 400,
        kind: "api1Medialink400ErrorAddAMediaLink",
        decode: { kind: "json", schema: api1Medialink400ErrorAddAMediaLinkSchema },
      },
    ];
  }
}
