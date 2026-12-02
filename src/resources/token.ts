import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  tokenGrantTypePasswordResponseSchema,
  type TokenGrantTypePasswordResponse,
} from "../models/token-grant-type-password-response.js";
import type { Servers } from "../servers.js";

export class Token {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Grant-Type Password
   *
   * @remarks
   * Use Username and password to get access token and refresh token
   *
   * @returns 200
   *
   * @throws {@link Token.GrantTypePasswordError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  grantTypePassword(
    request: Token.GrantTypePasswordRequest,
    options?: RequestOptions,
  ): ApiPromise<TokenGrantTypePasswordResponse, Token.GrantTypePasswordError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/token?grant_type=password"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "username", value: request.username, schema: s.string() },
            { name: "password", value: request.password, schema: s.string() },
            { name: "client_id", value: request.clientId, schema: s.string() },
            { name: "client_secret", value: request.clientSecret, schema: s.string() },
          ],
        },
      },
      {
        success: { kind: "json", schema: tokenGrantTypePasswordResponseSchema },
        errorFactory: Token.GrantTypePasswordError,
      },
      options,
    );
  }

  /**
   * Grant-Type Password (Scott)
   *
   * @returns 200
   *
   * @throws {@link Token.GrantTypePasswordScottError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  grantTypePasswordScott(
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Token.GrantTypePasswordScottError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/token"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Token.GrantTypePasswordScottError,
      },
      options,
    );
  }
}

export namespace Token {
  export type GrantTypePasswordRequest = {
    /** Act-On username (email) for the account */
    username: string;
    /** Act-On password for the username */
    password: string;
    /** Client ID */
    clientId: string;
    /** Client Secret */
    clientSecret: string;
  };

  export class GrantTypePasswordError extends ApiError {
    declare readonly payload:
      | Declared<"error401", Record<string, unknown>>
      | Declared<"error403", Record<string, unknown>>
      | Undeclared;

    static readonly errors: ErrorDecoders<GrantTypePasswordError> = [
      { on: 401, kind: "error401", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
      { on: 403, kind: "error403", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }

  export class GrantTypePasswordScottError extends ApiError {
    declare readonly payload: Declared<"error400", Record<string, unknown>> | Undeclared;

    static readonly errors: ErrorDecoders<GrantTypePasswordScottError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }
}
