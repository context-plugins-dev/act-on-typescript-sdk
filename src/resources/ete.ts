import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { eteV1EmailResponseSchema, type EteV1EmailResponse } from "../models/ete-v1-email-response.js";
import { eteV1Email500Error1Schema, type EteV1Email500Error1 } from "../models/ete-v1-email500-error1.js";
import {
  eteV1EmailResponse1Schema,
  type EteV1EmailResponse1,
} from "../models/unions/ete-v1-email-response1.js";
import type { Servers } from "../servers.js";

export class Ete {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * ETE Request
   *
   * @returns 200
   *
   * @throws {@link Ete.EteRequestError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  eteRequest(
    request: Ete.EteRequestRequest,
    options?: RequestOptions,
  ): ApiPromise<EteV1EmailResponse, Ete.EteRequestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ete/v1/email/{accountid}/{templateid}"),
        auth: this.#auth.sec0,
        pathParams: [
          { name: "accountid", value: request.accountid, schema: s.string() },
          { name: "templateid", value: request.templateid, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: eteV1EmailResponseSchema },
        errorFactory: Ete.EteRequestError,
      },
      options,
    );
  }
}

export namespace Ete {
  export type EteRequestRequest = {
    accountid: string;
    templateid: string;
  };

  export class EteRequestError extends ApiError {
    declare readonly payload:
      | Declared<"eteV1EmailResponse1", EteV1EmailResponse1>
      | Declared<"eteV1Email500Error1", EteV1Email500Error1>
      | Undeclared;

    static readonly errors: ErrorDecoders<EteRequestError> = [
      { on: 400, kind: "eteV1EmailResponse1", decode: { kind: "json", schema: eteV1EmailResponse1Schema } },
      { on: 500, kind: "eteV1Email500Error1", decode: { kind: "json", schema: eteV1Email500Error1Schema } },
    ];
  }
}
