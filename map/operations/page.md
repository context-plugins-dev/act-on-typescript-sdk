<!-- Generated file — do not edit; regenerated with the SDK. -->

# Page — operations

Accessor: `client.page` · Source: `src/resources/page.ts` · 5 operations · Request and error types: namespace `Page`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act-on`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteLandingPage

- **Signature**: `deleteLandingPage(request: Page.DeleteLandingPageRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `DELETE /api/1/page/{id}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Page.DeleteLandingPageRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### getLandingPage

- **Signature**: `getLandingPage(request: Page.GetLandingPageRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /api/1/page/{id}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Page.GetLandingPageRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### getLandingPageList

- **Signature**: `getLandingPageList(options?: RequestOptions): ApiPromise<Api1PageResponse[], ApiError>`
- **Wire**: `GET /api/1/page`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Api1PageResponse[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1PageResponse` | `api1PageResponseSchema` | `src/models/api1-page-response.ts` |

### getLandingPageReport

- **Signature**: `getLandingPageReport(request: Page.GetLandingPageReportRequest, options?: RequestOptions): ApiPromise<Api1PageReportResponse, Page.GetLandingPageReportError>`
- **Wire**: `GET /api/1/page/{id}/report`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Api1PageReportResponse`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Page.GetLandingPageReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1PageReport400ErrorGetLandingPageReport"` [400] `Api1PageReport400ErrorGetLandingPageReport` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Page.GetLandingPageReportRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1PageReportResponse` | `api1PageReportResponseSchema` | `src/models/api1-page-report-response.ts` |
| `Api1PageReport400ErrorGetLandingPageReport` | `api1PageReport400ErrorGetLandingPageReportSchema` | `src/models/api1-page-report400-error-get-landing-page-report.ts` |

### getLandingPageUrls

- **Signature**: `getLandingPageUrls(request: Page.GetLandingPageUrlsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /api/1/page/{id}/urls`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Page.GetLandingPageUrlsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

