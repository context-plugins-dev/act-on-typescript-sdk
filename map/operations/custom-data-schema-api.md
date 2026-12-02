<!-- Generated file — do not edit; regenerated with the SDK. -->

# CustomDataSchemaApi — operations

Accessor: `client.customDataSchemaApi` · Source: `src/resources/custom-data-schema-api.ts` · 9 operations · Request and error types: namespace `CustomDataSchemaApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act-on`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addFields

- **Server**: `defaultCustomObjectsServiceCustomDataDatasetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `addFields(request: CustomDataSchemaApi.AddFieldsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDataSchemaApi.AddFieldsError>`
- **Wire**: `POST /v1/{accountId}/schema/{objectId}/field`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON array
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `CustomDataSchemaApi.AddFieldsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpErrorResponse"` [400] `HttpErrorResponse` · `"httpErrorResponse2"` [401] `HttpErrorResponse` · `"error404"` [404] `Record<string, unknown>` · `"error415"` [415] `Record<string, unknown>` · `"httpErrorResponse3"` [500] `HttpErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataSchemaApi.AddFieldsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `objectId` | `path` | `string` | yes |
| `body` | `body` | `FieldDefinitionDto[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FieldDefinitionDto` | `fieldDefinitionDtoSchema` | `src/models/field-definition-dto.ts` |
| `HttpErrorResponse` | `httpErrorResponseSchema` | `src/models/http-error-response.ts` |

### createSchema

- **Server**: `defaultCustomObjectsServiceCustomDataDatasetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createSchema(request: CustomDataSchemaApi.CreateSchemaRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDataSchemaApi.CreateSchemaError>`
- **Wire**: `POST /v1/{accountId}/schema`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `CustomDataSchemaApi.CreateSchemaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpErrorResponse"` [400] `HttpErrorResponse` · `"httpErrorResponse2"` [401] `HttpErrorResponse` · `"error403"` [403] `Record<string, unknown>` · `"error409"` [409] `Record<string, unknown>` · `"error415"` [415] `Record<string, unknown>` · `"httpErrorResponse3"` [500] `HttpErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataSchemaApi.CreateSchemaRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes | — |
| `dryRun` | `query` | `boolean` | no | `false` |
| `body` | `body` | `CreateSchemaRequestDto` | yes | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateSchemaRequestDto` | `createSchemaRequestDtoSchema` | `src/models/create-schema-request-dto.ts` |
| `HttpErrorResponse` | `httpErrorResponseSchema` | `src/models/http-error-response.ts` |

### deleteAllSchemas

- **Server**: `defaultCustomObjectsServiceCustomDataDatasetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteAllSchemas(request: CustomDataSchemaApi.DeleteAllSchemasRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDataSchemaApi.DeleteAllSchemasError>`
- **Wire**: `DELETE /v1/{accountId}/schema/all`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `CustomDataSchemaApi.DeleteAllSchemasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpErrorResponse"` [400] `HttpErrorResponse` · `"httpErrorResponse2"` [401] `HttpErrorResponse` · `"error415"` [415] `Record<string, unknown>` · `"httpErrorResponse3"` [500] `HttpErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataSchemaApi.DeleteAllSchemasRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `hard` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpErrorResponse` | `httpErrorResponseSchema` | `src/models/http-error-response.ts` |

### deleteFields

- **Server**: `defaultCustomObjectsServiceCustomDataDatasetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteFields(request: CustomDataSchemaApi.DeleteFieldsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDataSchemaApi.DeleteFieldsError>`
- **Wire**: `DELETE /v1/{accountId}/schema/{objectId}/field`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON array
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `CustomDataSchemaApi.DeleteFieldsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpErrorResponse"` [400] `HttpErrorResponse` · `"httpErrorResponse2"` [401] `HttpErrorResponse` · `"error404"` [404] `Record<string, unknown>` · `"error415"` [415] `Record<string, unknown>` · `"httpErrorResponse3"` [500] `HttpErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataSchemaApi.DeleteFieldsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `objectId` | `path` | `string` | yes |
| `body` | `body` | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpErrorResponse` | `httpErrorResponseSchema` | `src/models/http-error-response.ts` |

### deleteSchema

- **Server**: `defaultCustomObjectsServiceCustomDataDatasetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteSchema(request: CustomDataSchemaApi.DeleteSchemaRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDataSchemaApi.DeleteSchemaError>`
- **Wire**: `DELETE /v1/{accountId}/schema/{objectId}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `CustomDataSchemaApi.DeleteSchemaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpErrorResponse"` [400] `HttpErrorResponse` · `"httpErrorResponse2"` [401] `HttpErrorResponse` · `"error404"` [404] `Record<string, unknown>` · `"error415"` [415] `Record<string, unknown>` · `"httpErrorResponse3"` [500] `HttpErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataSchemaApi.DeleteSchemaRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `objectId` | `path` | `string` | yes |
| `hard` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpErrorResponse` | `httpErrorResponseSchema` | `src/models/http-error-response.ts` |

### getAllSchemas

- **Server**: `defaultCustomObjectsServiceCustomDataDatasetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAllSchemas(request: CustomDataSchemaApi.GetAllSchemasRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDataSchemaApi.GetAllSchemasError>`
- **Wire**: `GET /v1/{accountId}/schema/all`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `CustomDataSchemaApi.GetAllSchemasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpErrorResponse"` [400] `HttpErrorResponse` · `"httpErrorResponse2"` [401] `HttpErrorResponse` · `"error415"` [415] `Record<string, unknown>` · `"httpErrorResponse3"` [500] `HttpErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataSchemaApi.GetAllSchemasRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpErrorResponse` | `httpErrorResponseSchema` | `src/models/http-error-response.ts` |

### getSchema

- **Server**: `defaultCustomObjectsServiceCustomDataDatasetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getSchema(request: CustomDataSchemaApi.GetSchemaRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDataSchemaApi.GetSchemaError>`
- **Wire**: `GET /v1/{accountId}/schema/{objectId}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `CustomDataSchemaApi.GetSchemaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpErrorResponse"` [400] `HttpErrorResponse` · `"httpErrorResponse2"` [401] `HttpErrorResponse` · `"error404"` [404] `Record<string, unknown>` · `"error415"` [415] `Record<string, unknown>` · `"httpErrorResponse3"` [500] `HttpErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataSchemaApi.GetSchemaRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `objectId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpErrorResponse` | `httpErrorResponseSchema` | `src/models/http-error-response.ts` |

### updateFields

- **Server**: `defaultCustomObjectsServiceCustomDataDatasetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateFields(request: CustomDataSchemaApi.UpdateFieldsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDataSchemaApi.UpdateFieldsError>`
- **Wire**: `PUT /v1/{accountId}/schema/{objectId}/field`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field, a bare top-level JSON array
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `CustomDataSchemaApi.UpdateFieldsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpErrorResponse"` [400] `HttpErrorResponse` · `"httpErrorResponse2"` [401] `HttpErrorResponse` · `"error404"` [404] `Record<string, unknown>` · `"httpErrorResponse3"` [500] `HttpErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataSchemaApi.UpdateFieldsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `objectId` | `path` | `string` | yes |
| `body` | `body` | `FieldDefinitionDto[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FieldDefinitionDto` | `fieldDefinitionDtoSchema` | `src/models/field-definition-dto.ts` |
| `HttpErrorResponse` | `httpErrorResponseSchema` | `src/models/http-error-response.ts` |

### updateSchema

- **Server**: `defaultCustomObjectsServiceCustomDataDatasetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateSchema(request: CustomDataSchemaApi.UpdateSchemaRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDataSchemaApi.UpdateSchemaError>`
- **Wire**: `PUT /v1/{accountId}/schema/{objectId}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `CustomDataSchemaApi.UpdateSchemaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpErrorResponse"` [400] `HttpErrorResponse` · `"httpErrorResponse2"` [401] `HttpErrorResponse` · `"error404"` [404] `Record<string, unknown>` · `"httpErrorResponse3"` [500] `HttpErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDataSchemaApi.UpdateSchemaRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `objectId` | `path` | `string` | yes |
| `body` | `body` | `CreateSchemaRequestDto` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateSchemaRequestDto` | `createSchemaRequestDtoSchema` | `src/models/create-schema-request-dto.ts` |
| `HttpErrorResponse` | `httpErrorResponseSchema` | `src/models/http-error-response.ts` |

