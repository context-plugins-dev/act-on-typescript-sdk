<!-- Generated file — do not edit; regenerated with the SDK. -->

# Image — operations

Accessor: `client.image` · Source: `src/resources/image.ts` · 5 operations · Request and error types: namespace `Image`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act-on`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addAnImage

- **Signature**: `addAnImage(request?: Image.AddAnImageRequest, options?: RequestOptions): ApiPromise<unknown, Image.AddAnImageError>`
- **Wire**: `POST /api/1/image`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Image.AddAnImageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1Image400ErrorAddAnImage"` [400] `Api1Image400ErrorAddAnImage` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Image.AddAnImageRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Api1ImageRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1ImageRequest` | `api1ImageRequestSchema` | `src/models/api1-image-request.ts` |
| `Api1Image400ErrorAddAnImage` | `api1Image400ErrorAddAnImageSchema` | `src/models/api1-image400-error-add-an-image.ts` |

### deleteAnImage

- **Signature**: `deleteAnImage(request: Image.DeleteAnImageRequest, options?: RequestOptions): ApiPromise<Api1ImageResponseDeleteAnImage, Image.DeleteAnImageError>`
- **Wire**: `DELETE /api/1/image/{id}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Api1ImageResponseDeleteAnImage`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Image.DeleteAnImageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1Image404ErrorDeleteAnImage"` [404] `Api1Image404ErrorDeleteAnImage` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Image.DeleteAnImageRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1ImageResponseDeleteAnImage` | `api1ImageResponseDeleteAnImageSchema` | `src/models/api1-image-response-delete-an-image.ts` |
| `Api1Image404ErrorDeleteAnImage` | `api1Image404ErrorDeleteAnImageSchema` | `src/models/api1-image404-error-delete-an-image.ts` |

### getAnImage

- **Signature**: `getAnImage(request: Image.GetAnImageRequest, options?: RequestOptions): ApiPromise<Api1ImageResponseGetAnImage, ApiError>`
- **Wire**: `GET /api/1/image/{id}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Api1ImageResponseGetAnImage`
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Image.GetAnImageRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1ImageResponseGetAnImage` | `api1ImageResponseGetAnImageSchema` | `src/models/api1-image-response-get-an-image.ts` |

### getImageList

- **Signature**: `getImageList(options?: RequestOptions): ApiPromise<Api1ImageResponse[], ApiError>`
- **Wire**: `GET /api/1/image`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Api1ImageResponse[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1ImageResponse` | `api1ImageResponseSchema` | `src/models/api1-image-response.ts` |

### updateAnImage

- **Signature**: `updateAnImage(request: Image.UpdateAnImageRequest, options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `PUT /api/1/image/{id}`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Image.UpdateAnImageRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `Api1ImageRequestUpdateAnImage` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1ImageRequestUpdateAnImage` | `api1ImageRequestUpdateAnImageSchema` | `src/models/api1-image-request-update-an-image.ts` |

