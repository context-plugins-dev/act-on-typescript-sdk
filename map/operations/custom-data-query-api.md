<!-- Generated file — do not edit; regenerated with the SDK. -->

# CustomDataQueryApi — operations

Accessor: `client.customDataQueryApi` · Source: `src/resources/custom-data-query-api.ts` · 3 operations · Request and error types: namespace `CustomDataQueryApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act-on`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cacheHydrationPreflight

- **Server**: `defaultCustomObjectsServiceCustomDataDatasetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `cacheHydrationPreflight(request: CustomDataQueryApi.CacheHydrationPreflightRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDataQueryApi.CacheHydrationPreflightError>`
- **Wire**: `POST /v1/{accountId}/query/joinWithOtherPreflight`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `CustomDataQueryApi.CacheHydrationPreflightError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpErrorResponse"` [400] `HttpErrorResponse` · `"httpErrorResponse2"` [401] `HttpErrorResponse` · `"error403"` [403] `Record<string, unknown>` · `"httpErrorResponse3"` [500] `HttpErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataQueryApi.CacheHydrationPreflightRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpErrorResponse` | `httpErrorResponseSchema` | `src/models/http-error-response.ts` |

### internalQueryData

- **Server**: `defaultCustomObjectsServiceCustomDataDatasetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `internalQueryData(request: CustomDataQueryApi.InternalQueryDataRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDataQueryApi.InternalQueryDataError>`
- **Wire**: `POST /v1/{accountId}/query/{objectId}/{datasetId}/joinWithOtherInternal`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `CustomDataQueryApi.InternalQueryDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpErrorResponse"` [400] `HttpErrorResponse` · `"httpErrorResponse2"` [401] `HttpErrorResponse` · `"error403"` [403] `Record<string, unknown>` · `"error404"` [404] `Record<string, unknown>` · `"httpErrorResponse3"` [500] `HttpErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataQueryApi.InternalQueryDataRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `objectId` | `path` | `string` | yes |
| `datasetId` | `path` | `string` | yes |
| `body` | `body` | `DataQueryRequestDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataQueryRequestDto` | `dataQueryRequestDtoSchema` | `src/models/data-query-request-dto.ts` |
| `HttpErrorResponse` | `httpErrorResponseSchema` | `src/models/http-error-response.ts` |

### queryData

- **Server**: `defaultCustomObjectsServiceCustomDataDatasetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `queryData(request: CustomDataQueryApi.QueryDataRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDataQueryApi.QueryDataError>`
- **Wire**: `POST /v1/{accountId}/query/{objectId}/{datasetId}/joinWithOther`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `CustomDataQueryApi.QueryDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpErrorResponse"` [400] `HttpErrorResponse` · `"httpErrorResponse2"` [401] `HttpErrorResponse` · `"error403"` [403] `Record<string, unknown>` · `"error404"` [404] `Record<string, unknown>` · `"httpErrorResponse3"` [500] `HttpErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataQueryApi.QueryDataRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `objectId` | `path` | `string` | yes |
| `datasetId` | `path` | `string` | yes |
| `body` | `body` | `DataQueryRequestDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataQueryRequestDto` | `dataQueryRequestDtoSchema` | `src/models/data-query-request-dto.ts` |
| `HttpErrorResponse` | `httpErrorResponseSchema` | `src/models/http-error-response.ts` |

