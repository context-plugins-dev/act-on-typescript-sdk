import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  api1ImageRequestUpdateAnImageSchema,
  type Api1ImageRequestUpdateAnImage,
} from "../models/api1-image-request-update-an-image.js";
import { api1ImageRequestSchema, type Api1ImageRequest } from "../models/api1-image-request.js";
import {
  api1ImageResponseDeleteAnImageSchema,
  type Api1ImageResponseDeleteAnImage,
} from "../models/api1-image-response-delete-an-image.js";
import {
  api1ImageResponseGetAnImageSchema,
  type Api1ImageResponseGetAnImage,
} from "../models/api1-image-response-get-an-image.js";
import { api1ImageResponseSchema, type Api1ImageResponse } from "../models/api1-image-response.js";
import {
  api1Image400ErrorAddAnImageSchema,
  type Api1Image400ErrorAddAnImage,
} from "../models/api1-image400-error-add-an-image.js";
import {
  api1Image404ErrorDeleteAnImageSchema,
  type Api1Image404ErrorDeleteAnImage,
} from "../models/api1-image404-error-delete-an-image.js";
import type { Servers } from "../servers.js";

export class Image {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add an image
   *
   * @remarks
   * Add a new image to your account. NOTE: This is a "multipart/form-data" post.
   *
   * @returns 200
   *
   * @throws {@link Image.AddAnImageError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addAnImage(
    request: Image.AddAnImageRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, Image.AddAnImageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/1/image"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => api1ImageRequestSchema)) },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Image.AddAnImageError,
      },
      options,
    );
  }

  /**
   * Delete an image
   *
   * @remarks
   * Delete an image (by id) from your account. To obtain a list of all images in the account the
   * associated ids, use Get image list
   *
   * @returns 200
   *
   * @throws {@link Image.DeleteAnImageError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAnImage(
    request: Image.DeleteAnImageRequest,
    options?: RequestOptions,
  ): ApiPromise<Api1ImageResponseDeleteAnImage, Image.DeleteAnImageError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/1/image/{id}"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: api1ImageResponseDeleteAnImageSchema },
        errorFactory: Image.DeleteAnImageError,
      },
      options,
    );
  }

  /**
   * Get an image
   *
   * @remarks
   * Get the image, specified by Act-On id, from the account. To obtain a list of all images in the
   * account the associated ids, use Get image list.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAnImage(
    request: Image.GetAnImageRequest,
    options?: RequestOptions,
  ): ApiPromise<Api1ImageResponseGetAnImage, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/image/{id}"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: api1ImageResponseGetAnImageSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get image list
   *
   * @remarks
   * Get a list of the images in your account.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getImageList(options?: RequestOptions): ApiPromise<Api1ImageResponse[], ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/1/image"),
        auth: this.#auth.sec0,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => api1ImageResponseSchema)) },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Update an image
   *
   * @remarks
   * Replace an existing image in the image repository.
   *
   * @returns 200
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActOnError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAnImage(
    request: Image.UpdateAnImageRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/1/image/{id}"),
        auth: this.#auth.sec0,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => api1ImageRequestUpdateAnImageSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace Image {
  export type AddAnImageRequest = {
    body?: Api1ImageRequest;
  };

  export class AddAnImageError extends ApiError {
    declare readonly payload:
      | Declared<"api1Image400ErrorAddAnImage", Api1Image400ErrorAddAnImage>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddAnImageError> = [
      {
        on: 400,
        kind: "api1Image400ErrorAddAnImage",
        decode: { kind: "json", schema: api1Image400ErrorAddAnImageSchema },
      },
    ];
  }

  export type DeleteAnImageRequest = {
    /** Specify the ID of the image */
    id: string;
  };

  export class DeleteAnImageError extends ApiError {
    declare readonly payload:
      | Declared<"api1Image404ErrorDeleteAnImage", Api1Image404ErrorDeleteAnImage>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAnImageError> = [
      {
        on: 404,
        kind: "api1Image404ErrorDeleteAnImage",
        decode: { kind: "json", schema: api1Image404ErrorDeleteAnImageSchema },
      },
    ];
  }

  export type GetAnImageRequest = {
    /** Specify the ID of the image */
    id: string;
  };

  export type UpdateAnImageRequest = {
    /** Specify the ID of the image */
    id: string;
    body?: Api1ImageRequestUpdateAnImage;
  };
}
