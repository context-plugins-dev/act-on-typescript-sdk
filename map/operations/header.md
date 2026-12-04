<!-- Generated file — do not edit; regenerated with the SDK. -->

# Header — operations

Accessor: `client.header` · Source: `src/resources/header.ts` · 5 operations · Request types: namespace `Header`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act-on`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addAHeader

- **Signature**: `addAHeader(request?: Header.AddAHeaderRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `POST /api/1/header/`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Header.AddAHeaderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Api1HeaderRequestAddAHeader` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1HeaderRequestAddAHeader` | `api1HeaderRequestAddAHeaderSchema` | `src/models/api1-header-request-add-aheader.ts` |

### deleteAHeader

- **Signature**: `deleteAHeader(request: Header.DeleteAHeaderRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `DELETE /api/1/header/{id}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Header.DeleteAHeaderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### getAHeader

- **Signature**: `getAHeader(request: Header.GetAHeaderRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /api/1/header/{id}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Header.GetAHeaderRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### getHeaderList

- **Signature**: `getHeaderList(options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /api/1/header`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### updateAHeader

- **Signature**: `updateAHeader(request: Header.UpdateAHeaderRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `PUT /api/1/header/{id}`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Header.UpdateAHeaderRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `Api1HeaderRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1HeaderRequest` | `api1HeaderRequestSchema` | `src/models/api1-header-request.ts` |

