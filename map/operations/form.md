<!-- Generated file — do not edit; regenerated with the SDK. -->

# Form — operations

Accessor: `client.form` · Source: `src/resources/form.ts` · 3 operations · Request and error types: namespace `Form`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act-on`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getClassicFormUrls

- **Signature**: `getClassicFormUrls(request: Form.GetClassicFormUrlsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /api/1/form/{id}/urls`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Form.GetClassicFormUrlsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### getFormList

- **Signature**: `getFormList(options?: RequestOptions): ApiPromise<Api1FormResponse[], ApiError>`
- **Wire**: `GET /api/1/form`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Api1FormResponse[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1FormResponse` | `api1FormResponseSchema` | `src/models/api1-form-response.ts` |

### getFormReport

- **Signature**: `getFormReport(request: Form.GetFormReportRequest, options?: RequestOptions): ApiPromise<Api1FormReportResponse, Form.GetFormReportError>`
- **Wire**: `GET /api/1/form/{id}/report`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Api1FormReportResponse`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Form.GetFormReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1FormReport400ErrorGetFormReport"` [400] `Api1FormReport400ErrorGetFormReport` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Form.GetFormReportRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1FormReportResponse` | `api1FormReportResponseSchema` | `src/models/api1-form-report-response.ts` |
| `Api1FormReport400ErrorGetFormReport` | `api1FormReport400ErrorGetFormReportSchema` | `src/models/api1-form-report400-error-get-form-report.ts` |

