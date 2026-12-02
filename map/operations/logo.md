<!-- Generated file — do not edit; regenerated with the SDK. -->

# Logo — operations

Accessor: `client.logo` · Source: `src/resources/logo.ts` · 5 operations · Request and error types: namespace `Logo`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act-on`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addALogo

- **Signature**: `addALogo(request?: Logo.AddALogoRequest, options?: RequestOptions): ApiPromise<Api1LogoResponse1, Logo.AddALogoError>`
- **Wire**: `POST /api/1/logo`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Api1LogoResponse1`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Logo.AddALogoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1Logo400Error1"` [400] `Api1Logo400Error1` · `"api1Logo422Error1"` [422] `Api1Logo422Error1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Logo.AddALogoRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Api1LogoRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1LogoRequest` | `api1LogoRequestSchema` | `src/models/api1-logo-request.ts` |
| `Api1LogoResponse1` | `api1LogoResponse1Schema` | `src/models/api1-logo-response1.ts` |
| `Api1Logo400Error1` | `api1Logo400Error1Schema` | `src/models/api1-logo400-error1.ts` |
| `Api1Logo422Error1` | `api1Logo422Error1Schema` | `src/models/api1-logo422-error1.ts` |

### deleteALogo

- **Signature**: `deleteALogo(request: Logo.DeleteALogoRequest, options?: RequestOptions): ApiPromise<Api1LogoResponse4, Logo.DeleteALogoError>`
- **Wire**: `DELETE /api/1/logo/{id}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Api1LogoResponse4`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Logo.DeleteALogoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1Logo404Error1"` [404] `Api1Logo404Error1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Logo.DeleteALogoRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1LogoResponse4` | `api1LogoResponse4Schema` | `src/models/api1-logo-response4.ts` |
| `Api1Logo404Error1` | `api1Logo404Error1Schema` | `src/models/api1-logo404-error1.ts` |

### getALogo

- **Signature**: `getALogo(request: Logo.GetALogoRequest, options?: RequestOptions): ApiPromise<Api1LogoResponse2, Logo.GetALogoError>`
- **Wire**: `GET /api/1/logo/{id}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Api1LogoResponse2`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Logo.GetALogoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1Logo404Error1"` [404] `Api1Logo404Error1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Logo.GetALogoRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1LogoResponse2` | `api1LogoResponse2Schema` | `src/models/api1-logo-response2.ts` |
| `Api1Logo404Error1` | `api1Logo404Error1Schema` | `src/models/api1-logo404-error1.ts` |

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

- **Signature**: `updateALogo(request: Logo.UpdateALogoRequest, options?: RequestOptions): ApiPromise<Api1LogoResponse1, Logo.UpdateALogoError>`
- **Wire**: `PUT /api/1/logo/{id}`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Api1LogoResponse1`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Logo.UpdateALogoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1Logo400Error1"` [400] `Api1Logo400Error1` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Logo.UpdateALogoRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `Api1LogoRequest1` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1LogoRequest1` | `api1LogoRequest1Schema` | `src/models/api1-logo-request1.ts` |
| `Api1LogoResponse1` | `api1LogoResponse1Schema` | `src/models/api1-logo-response1.ts` |
| `Api1Logo400Error1` | `api1Logo400Error1Schema` | `src/models/api1-logo400-error1.ts` |

