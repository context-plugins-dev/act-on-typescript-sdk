<!-- Generated file — do not edit; regenerated with the SDK. -->

# Ete — operations

Accessor: `client.ete` · Source: `src/resources/ete.ts` · 1 operation · Request and error types: namespace `Ete`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act-on`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### eteRequest

- **Signature**: `eteRequest(request: Ete.EteRequestRequest, options?: RequestOptions): ApiPromise<EteV1EmailResponse, Ete.EteRequestError>`
- **Wire**: `POST /ete/v1/email/{accountid}/{templateid}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EteV1EmailResponse`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ete.EteRequestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"eteV1EmailResponseEteRequest"` [400] `EteV1EmailResponseEteRequest` · `"eteV1Email500ErrorEteRequest"` [500] `EteV1Email500ErrorEteRequest` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ete.EteRequestRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountid` | `path` | `string` | yes |
| `templateid` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EteV1EmailResponse` | `eteV1EmailResponseSchema` | `src/models/ete-v1-email-response.ts` |
| `EteV1EmailResponseEteRequest` | `eteV1EmailResponseEteRequestSchema` | `src/models/unions/ete-v1-email-response-ete-request.ts` |
| `EteV1Email500ErrorEteRequest` | `eteV1Email500ErrorEteRequestSchema` | `src/models/ete-v1-email500-error-ete-request.ts` |

