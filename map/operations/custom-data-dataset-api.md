<!-- Generated file — do not edit; regenerated with the SDK. -->

# CustomDataDatasetApi — operations

Accessor: `client.customDataDatasetApi` · Source: `src/resources/custom-data-dataset-api.ts` · 12 operations · Request and error types: namespace `CustomDataDatasetApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act-on`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDataset

- **Server**: `defaultCustomObjectsServiceCustomDataDatasetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createDataset(request: CustomDataDatasetApi.CreateDatasetRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDataDatasetApi.CreateDatasetError>`
- **Wire**: `POST /v1/{accountId}/data/{objectId}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `CustomDataDatasetApi.CreateDatasetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpErrorResponse"` [400] `HttpErrorResponse` · `"httpErrorResponse2"` [401] `HttpErrorResponse` · `"error403"` [403] `Record<string, unknown>` · `"httpErrorResponse3"` [500] `HttpErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataDatasetApi.CreateDatasetRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `objectId` | `path` | `string` | yes |
| `body` | `body` | `CreateDatasetRequestDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateDatasetRequestDto` | `createDatasetRequestDtoSchema` | `src/models/create-dataset-request-dto.ts` |
| `HttpErrorResponse` | `httpErrorResponseSchema` | `src/models/http-error-response.ts` |

### deleteDataset

- **Server**: `defaultCustomObjectsServiceCustomDataDatasetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteDataset(request: CustomDataDatasetApi.DeleteDatasetRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDataDatasetApi.DeleteDatasetError>`
- **Wire**: `DELETE /v1/{accountId}/data/{objectId}/{identifier}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `CustomDataDatasetApi.DeleteDatasetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpErrorResponse"` [400] `HttpErrorResponse` · `"httpErrorResponse2"` [401] `HttpErrorResponse` · `"error403"` [403] `Record<string, unknown>` · `"httpErrorResponse3"` [500] `HttpErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataDatasetApi.DeleteDatasetRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `objectId` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpErrorResponse` | `httpErrorResponseSchema` | `src/models/http-error-response.ts` |

### deleteIds

- **Server**: `defaultCustomObjectsServiceCustomDataDatasetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteIds(request: CustomDataDatasetApi.DeleteIdsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDataDatasetApi.DeleteIdsError>`
- **Wire**: `DELETE /v1/{accountId}/data/{objectId}/{identifier}/ids`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `CustomDataDatasetApi.DeleteIdsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpErrorResponse"` [400] `HttpErrorResponse` · `"httpErrorResponse2"` [401] `HttpErrorResponse` · `"error403"` [403] `Record<string, unknown>` · `"httpErrorResponse3"` [500] `HttpErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataDatasetApi.DeleteIdsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `objectId` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |
| `body` | `body` | `DeleteRecordsRequestDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteRecordsRequestDto` | `deleteRecordsRequestDtoSchema` | `src/models/delete-records-request-dto.ts` |
| `HttpErrorResponse` | `httpErrorResponseSchema` | `src/models/http-error-response.ts` |

### describeDataset

- **Server**: `defaultCustomObjectsServiceCustomDataDatasetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeDataset(request: CustomDataDatasetApi.DescribeDatasetRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDataDatasetApi.DescribeDatasetError>`
- **Wire**: `GET /v1/{accountId}/data/{objectId}/{identifier}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `CustomDataDatasetApi.DescribeDatasetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpErrorResponse"` [400] `HttpErrorResponse` · `"httpErrorResponse2"` [401] `HttpErrorResponse` · `"error403"` [403] `Record<string, unknown>` · `"error404"` [404] `Record<string, unknown>` · `"httpErrorResponse3"` [500] `HttpErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataDatasetApi.DescribeDatasetRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `objectId` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpErrorResponse` | `httpErrorResponseSchema` | `src/models/http-error-response.ts` |

### getJobReport

- **Server**: `defaultCustomObjectsServiceCustomDataDatasetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getJobReport(request: CustomDataDatasetApi.GetJobReportRequest, options?: RequestOptions): ApiPromise<undefined, CustomDataDatasetApi.GetJobReportError>`
- **Wire**: `GET /v1/{accountId}/data/report/{jobId}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ActOnError` with `kind: "api"`, an instance of `CustomDataDatasetApi.GetJobReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpErrorResponse"` [400] `HttpErrorResponse` · `"httpErrorResponse2"` [401] `HttpErrorResponse` · `"error403"` [403] no body · `"error415"` [415] no body · `"httpErrorResponse3"` [500] `HttpErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataDatasetApi.GetJobReportRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `jobId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpErrorResponse` | `httpErrorResponseSchema` | `src/models/http-error-response.ts` |

### getJobStatus

- **Server**: `defaultCustomObjectsServiceCustomDataDatasetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getJobStatus(request: CustomDataDatasetApi.GetJobStatusRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDataDatasetApi.GetJobStatusError>`
- **Wire**: `GET /v1/{accountId}/data/status/{jobId}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `CustomDataDatasetApi.GetJobStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpErrorResponse"` [400] `HttpErrorResponse` · `"httpErrorResponse2"` [401] `HttpErrorResponse` · `"error403"` [403] `Record<string, unknown>` · `"error415"` [415] `Record<string, unknown>` · `"httpErrorResponse3"` [500] `HttpErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataDatasetApi.GetJobStatusRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `jobId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpErrorResponse` | `httpErrorResponseSchema` | `src/models/http-error-response.ts` |

### ingestFile

- **Server**: `defaultCustomObjectsServiceCustomDataDatasetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `ingestFile(request: CustomDataDatasetApi.IngestFileRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDataDatasetApi.IngestFileError>`
- **Wire**: `POST /v1/{accountId}/data/{objectId}/{identifier}/file`
- **Auth**: `bearerAuth`
- **Request body**: `multipart/form-data` — every field marked `form`. `file` is a file part, framed as bytes rather than encoded. The platform writes the boundary, or the SDK does when a file part streams
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `CustomDataDatasetApi.IngestFileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpErrorResponse"` [400] `HttpErrorResponse` · `"httpErrorResponse2"` [401] `HttpErrorResponse` · `"error403"` [403] `Record<string, unknown>` · `"error409"` [409] `Record<string, unknown>` · `"error415"` [415] `Record<string, unknown>` · `"httpErrorResponse3"` [500] `HttpErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataDatasetApi.IngestFileRequest` (9):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes | — |
| `objectId` | `path` | `string` | yes | — |
| `identifier` | `path` | `string` | yes | — |
| `ingestMode` | `query` | `IngestMode` | no | `IngestMode.Upsert` |
| `createNewDataset` | `query` | `boolean` | no | `false` |
| `abortOnInvalidRow` | `query` | `boolean` | no | `false` |
| `description` | `query` | `string` | no | — |
| `fileType` | `query` | `string` | no | `"csv"` |
| `file` | `form` | `FileInput` | yes | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `IngestMode` | `ingestModeSchema` | `src/models/ingest-mode.ts` |
| `HttpErrorResponse` | `httpErrorResponseSchema` | `src/models/http-error-response.ts` |

### ingestJsonStream

- **Server**: `defaultCustomObjectsServiceCustomDataDatasetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `ingestJsonStream(request: CustomDataDatasetApi.IngestJsonStreamRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDataDatasetApi.IngestJsonStreamError>`
- **Wire**: `POST /v1/{accountId}/data/{objectId}/{identifier}/json`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `CustomDataDatasetApi.IngestJsonStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpErrorResponse"` [400] `HttpErrorResponse` · `"httpErrorResponse2"` [401] `HttpErrorResponse` · `"error403"` [403] `Record<string, unknown>` · `"error409"` [409] `Record<string, unknown>` · `"error415"` [415] `Record<string, unknown>` · `"httpErrorResponse3"` [500] `HttpErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataDatasetApi.IngestJsonStreamRequest` (7):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes | — |
| `objectId` | `path` | `string` | yes | — |
| `identifier` | `path` | `string` | yes | — |
| `ingestMode` | `query` | `string` | yes | — |
| `abortOnInvalidRow` | `query` | `boolean` | yes | — |
| `description` | `query` | `string` | no | — |
| `createNewDataset` | `query` | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpErrorResponse` | `httpErrorResponseSchema` | `src/models/http-error-response.ts` |

### listAllDatasets

- **Server**: `defaultCustomObjectsServiceCustomDataDatasetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAllDatasets(request: CustomDataDatasetApi.ListAllDatasetsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDataDatasetApi.ListAllDatasetsError>`
- **Wire**: `GET /v1/{accountId}/data/all`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `CustomDataDatasetApi.ListAllDatasetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpErrorResponse"` [400] `HttpErrorResponse` · `"httpErrorResponse2"` [401] `HttpErrorResponse` · `"error403"` [403] `Record<string, unknown>` · `"httpErrorResponse3"` [500] `HttpErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataDatasetApi.ListAllDatasetsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpErrorResponse` | `httpErrorResponseSchema` | `src/models/http-error-response.ts` |

### listDatasetsBySchemaId

- **Server**: `defaultCustomObjectsServiceCustomDataDatasetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDatasetsBySchemaId(request: CustomDataDatasetApi.ListDatasetsBySchemaIdRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDataDatasetApi.ListDatasetsBySchemaIdError>`
- **Wire**: `GET /v1/{accountId}/data/{objectId}/all`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `CustomDataDatasetApi.ListDatasetsBySchemaIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpErrorResponse"` [400] `HttpErrorResponse` · `"httpErrorResponse2"` [401] `HttpErrorResponse` · `"error403"` [403] `Record<string, unknown>` · `"httpErrorResponse3"` [500] `HttpErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataDatasetApi.ListDatasetsBySchemaIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `objectId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpErrorResponse` | `httpErrorResponseSchema` | `src/models/http-error-response.ts` |

### updateDataset

- **Server**: `defaultCustomObjectsServiceCustomDataDatasetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateDataset(request: CustomDataDatasetApi.UpdateDatasetRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDataDatasetApi.UpdateDatasetError>`
- **Wire**: `POST /v1/{accountId}/data/{objectId}/{identifier}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `CustomDataDatasetApi.UpdateDatasetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpErrorResponse"` [400] `HttpErrorResponse` · `"httpErrorResponse2"` [401] `HttpErrorResponse` · `"error403"` [403] `Record<string, unknown>` · `"error404"` [404] `Record<string, unknown>` · `"error409"` [409] `Record<string, unknown>` · `"httpErrorResponse3"` [500] `HttpErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataDatasetApi.UpdateDatasetRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `objectId` | `path` | `string` | yes |
| `identifier` | `path` | `string` | yes |
| `body` | `body` | `UpdateDatasetRequestDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateDatasetRequestDto` | `updateDatasetRequestDtoSchema` | `src/models/update-dataset-request-dto.ts` |
| `HttpErrorResponse` | `httpErrorResponseSchema` | `src/models/http-error-response.ts` |

### validateFile

- **Server**: `defaultCustomObjectsServiceCustomDataDatasetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `validateFile(request: CustomDataDatasetApi.ValidateFileRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDataDatasetApi.ValidateFileError>`
- **Wire**: `POST /v1/{accountId}/data/{objectId}/validate`
- **Auth**: `bearerAuth`
- **Request body**: `multipart/form-data` — every field marked `form`. `file` is a file part, framed as bytes rather than encoded. The platform writes the boundary, or the SDK does when a file part streams
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `CustomDataDatasetApi.ValidateFileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpErrorResponse"` [400] `HttpErrorResponse` · `"httpErrorResponse2"` [401] `HttpErrorResponse` · `"error403"` [403] `Record<string, unknown>` · `"error409"` [409] `Record<string, unknown>` · `"error415"` [415] `Record<string, unknown>` · `"httpErrorResponse3"` [500] `HttpErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataDatasetApi.ValidateFileRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `objectId` | `path` | `string` | yes |
| `file` | `form` | `FileInput` | yes |
| `fileType` | `form` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpErrorResponse` | `httpErrorResponseSchema` | `src/models/http-error-response.ts` |

