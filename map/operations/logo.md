<!-- Generated file — do not edit; regenerated with the SDK. -->

# Logo — operations

Accessor: `client.logo` · Source: `src/resources/logo.ts` · 5 operations · Request and error types: namespace `Logo`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act-on`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addALogo

- **Signature**: `addALogo(request?: Logo.AddALogoRequest, options?: RequestOptions): ApiPromise<Api1LogoResponseWithStatus, Logo.AddALogoError>`
- **Wire**: `POST /api/1/logo`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Api1LogoResponseWithStatus`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Logo.AddALogoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1Logo400ErrorModel"` [400] `Api1Logo400ErrorModel` · `"api1Logo422ErrorAddALogo"` [422] `Api1Logo422ErrorAddALogo` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Logo.AddALogoRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Api1LogoRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1LogoRequest` | `api1LogoRequestSchema` | `src/models/api1-logo-request.ts` |
| `Api1LogoResponseWithStatus` | `api1LogoResponseWithStatusSchema` | `src/models/api1-logo-response-with-status.ts` |
| `Api1Logo400ErrorModel` | `api1Logo400ErrorModelSchema` | `src/models/api1-logo400-error-model.ts` |
| `Api1Logo422ErrorAddALogo` | `api1Logo422ErrorAddALogoSchema` | `src/models/api1-logo422-error-add-alogo.ts` |

### deleteALogo

- **Signature**: `deleteALogo(request: Logo.DeleteALogoRequest, options?: RequestOptions): ApiPromise<Api1LogoResponseDeleteALogo, Logo.DeleteALogoError>`
- **Wire**: `DELETE /api/1/logo/{id}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Api1LogoResponseDeleteALogo`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Logo.DeleteALogoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1Logo404ErrorModel"` [404] `Api1Logo404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Logo.DeleteALogoRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1LogoResponseDeleteALogo` | `api1LogoResponseDeleteALogoSchema` | `src/models/api1-logo-response-delete-alogo.ts` |
| `Api1Logo404ErrorModel` | `api1Logo404ErrorModelSchema` | `src/models/api1-logo404-error-model.ts` |

### getALogo

- **Signature**: `getALogo(request: Logo.GetALogoRequest, options?: RequestOptions): ApiPromise<Api1LogoResponseGetALogo, Logo.GetALogoError>`
- **Wire**: `GET /api/1/logo/{id}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Api1LogoResponseGetALogo`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Logo.GetALogoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1Logo404ErrorModel"` [404] `Api1Logo404ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Logo.GetALogoRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1LogoResponseGetALogo` | `api1LogoResponseGetALogoSchema` | `src/models/api1-logo-response-get-alogo.ts` |
| `Api1Logo404ErrorModel` | `api1Logo404ErrorModelSchema` | `src/models/api1-logo404-error-model.ts` |

### getLogoList

- **Signature**: `getLogoList(options?: RequestOptions): ApiPromise<Api1LogoResponse, ApiError>`
- **Wire**: `GET /api/1/logo`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Api1LogoResponse`
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1LogoResponse` | `api1LogoResponseSchema` | `src/models/api1-logo-response.ts` |

### updateALogo

- **Signature**: `updateALogo(request: Logo.UpdateALogoRequest, options?: RequestOptions): ApiPromise<Api1LogoResponseWithStatus, Logo.UpdateALogoError>`
- **Wire**: `PUT /api/1/logo/{id}`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Api1LogoResponseWithStatus`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Logo.UpdateALogoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1Logo400ErrorModel"` [400] `Api1Logo400ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Logo.UpdateALogoRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `Api1LogoRequestUpdateALogo` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1LogoRequestUpdateALogo` | `api1LogoRequestUpdateALogoSchema` | `src/models/api1-logo-request-update-alogo.ts` |
| `Api1LogoResponseWithStatus` | `api1LogoResponseWithStatusSchema` | `src/models/api1-logo-response-with-status.ts` |
| `Api1Logo400ErrorModel` | `api1Logo400ErrorModelSchema` | `src/models/api1-logo400-error-model.ts` |

