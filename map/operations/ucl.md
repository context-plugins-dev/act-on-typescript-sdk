<!-- Generated file — do not edit; regenerated with the SDK. -->

# Ucl — operations

Accessor: `client.ucl` · Source: `src/resources/ucl.ts` · 46 operations · Request and error types: namespace `Ucl`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act-on`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addASingleContactToTheActOnContactsList

- **Signature**: `addASingleContactToTheActOnContactsList(request: Ucl.AddASingleContactToTheActOnContactsListRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.AddASingleContactToTheActOnContactsListError>`
- **Wire**: `POST /ucl/v2/{accountId}/contact/`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.AddASingleContactToTheActOnContactsListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error406"` [406] `unknown` · `"error409"` [409] `unknown` · `"error415"` [415] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.AddASingleContactToTheActOnContactsListRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `createContactMethod` | `query` | `CreateContactMethod` | yes |
| `body` | `body` | `UclV2ContactRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateContactMethod` | `createContactMethodSchema` | `src/models/create-contact-method.ts` |
| `UclV2ContactRequest` | `uclV2ContactRequestSchema` | `src/models/ucl-v2-contact-request.ts` |

### addContactsToADirectSelectSegment

- **Signature**: `addContactsToADirectSelectSegment(request: Ucl.AddContactsToADirectSelectSegmentRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.AddContactsToADirectSelectSegmentError>`
- **Wire**: `PUT /ucl/v2/{accountId}/segment/{segmentId}/contacts`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.AddContactsToADirectSelectSegmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error415"` [415] `unknown` · `"error500"` [500] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.AddContactsToADirectSelectSegmentRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `segmentId` | `path` | `string` | yes |
| `body` | `body` | `UclV2SegmentContactsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UclV2SegmentContactsRequest` | `uclV2SegmentContactsRequestSchema` | `src/models/ucl-v2-segment-contacts-request.ts` |

### addContactsToADirectSelectSegmentByExternalId

- **Signature**: `addContactsToADirectSelectSegmentByExternalId(request: Ucl.AddContactsToADirectSelectSegmentByExternalIdRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.AddContactsToADirectSelectSegmentByExternalIdError>`
- **Wire**: `PUT /ucl/v2/{accountId}/segment/{segmentId}/externalId/contacts`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.AddContactsToADirectSelectSegmentByExternalIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error415"` [415] `unknown` · `"error500"` [500] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.AddContactsToADirectSelectSegmentByExternalIdRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `segmentId` | `path` | `string` | yes |
| `body` | `body` | `UclV2SegmentExternalIdContactsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UclV2SegmentExternalIdContactsRequest` | `uclV2SegmentExternalIdContactsRequestSchema` | `src/models/ucl-v2-segment-external-id-contacts-request.ts` |

### addField

- **Signature**: `addField(request: Ucl.AddFieldRequest, options?: RequestOptions): ApiPromise<UclV2SchemaFieldResponse, Ucl.AddFieldError>`
- **Wire**: `POST /ucl/v2/{accountId}/schema/field/`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UclV2SchemaFieldResponse`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.AddFieldError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error415"` [415] `unknown` · `"error500"` [500] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.AddFieldRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `body` | `body` | `UclV2SchemaFieldRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UclV2SchemaFieldRequest` | `uclV2SchemaFieldRequestSchema` | `src/models/ucl-v2-schema-field-request.ts` |
| `UclV2SchemaFieldResponse` | `uclV2SchemaFieldResponseSchema` | `src/models/unions/ucl-v2-schema-field-response.ts` |

### createASegment

- **Signature**: `createASegment(request: Ucl.CreateASegmentRequest, options?: RequestOptions): ApiPromise<UclV2SegmentResponse, Ucl.CreateASegmentError>`
- **Wire**: `POST /ucl/v2/{accountId}/segment/`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UclV2SegmentResponse`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.CreateASegmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error409"` [409] `unknown` · `"error415"` [415] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.CreateASegmentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `number` | yes |
| `body` | `body` | `UclV2SegmentRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UclV2SegmentRequest` | `uclV2SegmentRequestSchema` | `src/models/ucl-v2-segment-request.ts` |
| `UclV2SegmentResponse` | `uclV2SegmentResponseSchema` | `src/models/ucl-v2-segment-response.ts` |

### createAnImportDefinition

- **Signature**: `createAnImportDefinition(request: Ucl.CreateAnImportDefinitionRequest, options?: RequestOptions): ApiPromise<UclV2ImportDefinitionResponse, Ucl.CreateAnImportDefinitionError>`
- **Wire**: `POST /ucl/v2/{accountId}/import/definition`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UclV2ImportDefinitionResponse`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.CreateAnImportDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error401"` [401] `unknown` · `"error415"` [415] `unknown` · `"error500"` [500] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.CreateAnImportDefinitionRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `number` | yes |
| `body` | `body` | `UclV2ImportDefinitionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UclV2ImportDefinitionRequest` | `uclV2ImportDefinitionRequestSchema` | `src/models/ucl-v2-import-definition-request.ts` |
| `UclV2ImportDefinitionResponse` | `uclV2ImportDefinitionResponseSchema` | `src/models/ucl-v2-import-definition-response.ts` |

### deleteContactInTheActOnContactsListByEmailAddress

- **Signature**: `deleteContactInTheActOnContactsListByEmailAddress(request: Ucl.DeleteContactInTheActOnContactsListByEmailAddressRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.DeleteContactInTheActOnContactsListByEmailAddressError>`
- **Wire**: `DELETE /ucl/v2/{accountId}/contact/email/{emailAddress}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.DeleteContactInTheActOnContactsListByEmailAddressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error404"` [404] `unknown` · `"error406"` [406] `unknown` · `"error500"` [500] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.DeleteContactInTheActOnContactsListByEmailAddressRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes | — |
| `emailAddress` | `path` | `string` | yes | — |
| `deleteContactPolicy` | `query` | `string` | no | `"OLDEST_CONTACT"` |

### deleteContactInTheActOnContactsListByExternalidAndObjectType

- **Signature**: `deleteContactInTheActOnContactsListByExternalidAndObjectType(request: Ucl.DeleteContactInTheActOnContactsListByExternalidAndObjectTypeRequest, options?: RequestOptions): ApiPromise<boolean, Ucl.DeleteContactInTheActOnContactsListByExternalidAndObjectTypeError>`
- **Wire**: `DELETE /ucl/v2/{accountId}/contact/externalId/{objectType}/{externalId}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `boolean` — a bare `application/json` boolean; the success type *is* the boolean
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.DeleteContactInTheActOnContactsListByExternalidAndObjectTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error404"` [404] `unknown` · `"error406"` [406] `unknown` · `"error500"` [500] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.DeleteContactInTheActOnContactsListByExternalidAndObjectTypeRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `externalId` | `path` | `string` | yes |
| `objectType` | `path` | `string` | yes |

### deleteContactsInTheActOnContactsListByEmails

- **Signature**: `deleteContactsInTheActOnContactsListByEmails(request: Ucl.DeleteContactsInTheActOnContactsListByEmailsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.DeleteContactsInTheActOnContactsListByEmailsError>`
- **Wire**: `DELETE /ucl/v2/{accountId}/contact/emails`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.DeleteContactsInTheActOnContactsListByEmailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error406"` [406] `unknown` · `"error500"` [500] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.DeleteContactsInTheActOnContactsListByEmailsRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes | — |
| `deleteContactPolicy` | `query` | `string` | no | `"OLDEST_CONTACT"` |
| `body` | `body` | `UclV2ContactEmailsRequest` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `UclV2ContactEmailsRequest` | `uclV2ContactEmailsRequestSchema` | `src/models/ucl-v2-contact-emails-request.ts` |

### deleteContactsInTheActOnContactsListByIds

- **Signature**: `deleteContactsInTheActOnContactsListByIds(request: Ucl.DeleteContactsInTheActOnContactsListByIdsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.DeleteContactsInTheActOnContactsListByIdsError>`
- **Wire**: `DELETE /ucl/v2/{accountId}/contact/ids`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.DeleteContactsInTheActOnContactsListByIdsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.DeleteContactsInTheActOnContactsListByIdsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `body` | `body` | `UclV2ContactIdsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UclV2ContactIdsRequest` | `uclV2ContactIdsRequestSchema` | `src/models/ucl-v2-contact-ids-request.ts` |

### deleteField

- **Signature**: `deleteField(request: Ucl.DeleteFieldRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.DeleteFieldError>`
- **Wire**: `DELETE /ucl/v2/{accountId}/schema/field/{fieldId}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.DeleteFieldError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error415"` [415] `unknown` · `"error500"` [500] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.DeleteFieldRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `fieldId` | `path` | `string` | yes |

### deleteImportDefinitionById

- **Signature**: `deleteImportDefinitionById(request: Ucl.DeleteImportDefinitionByIdRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.DeleteImportDefinitionByIdError>`
- **Wire**: `DELETE /ucl/v2/{accountId}/import/definition/{importDefinitionId}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.DeleteImportDefinitionByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error401"` [401] `unknown` · `"error415"` [415] `unknown` · `"error500"` [500] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.DeleteImportDefinitionByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `importDefinitionId` | `path` | `string` | yes |

### deleteSegment

- **Signature**: `deleteSegment(request: Ucl.DeleteSegmentRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.DeleteSegmentError>`
- **Wire**: `DELETE /ucl/v2/{accountId}/segment/{segmentId}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.DeleteSegmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error403"` [403] `unknown` · `"error404"` [404] `unknown` · `"error415"` [415] `unknown` · `"error500"` [500] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.DeleteSegmentRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `segmentId` | `path` | `string` | yes |

### getAllScoresForAContactByEmailAddress

- **Signature**: `getAllScoresForAContactByEmailAddress(request: Ucl.GetAllScoresForAContactByEmailAddressRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.GetAllScoresForAContactByEmailAddressError>`
- **Wire**: `GET /ucl/v2/{accountId}/contactReport/email/{emailAddress}/scores`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.GetAllScoresForAContactByEmailAddressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error404"` [404] `unknown` · `"error415"` [415] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.GetAllScoresForAContactByEmailAddressRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `emailAddress` | `path` | `string` | yes |

### getAllScoresForAContactByExternalidAndObjectType

- **Signature**: `getAllScoresForAContactByExternalidAndObjectType(request: Ucl.GetAllScoresForAContactByExternalidAndObjectTypeRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.GetAllScoresForAContactByExternalidAndObjectTypeError>`
- **Wire**: `GET /ucl/v2/{accountId}/contactReport/externalId/{objectType}/{externalId}/scores`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.GetAllScoresForAContactByExternalidAndObjectTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error404"` [404] `unknown` · `"error415"` [415] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.GetAllScoresForAContactByExternalidAndObjectTypeRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `externalId` | `path` | `string` | yes |
| `objectType` | `path` | `string` | yes |

### getAllScoresForAContactById

- **Signature**: `getAllScoresForAContactById(request: Ucl.GetAllScoresForAContactByIdRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.GetAllScoresForAContactByIdError>`
- **Wire**: `GET /ucl/v2/{accountId}/contactReport/id/{id}/scores`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.GetAllScoresForAContactByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error404"` [404] `unknown` · `"error415"` [415] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.GetAllScoresForAContactByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |

### getAllSegmentsThatTheContactBelongByEmailAddress

- **Signature**: `getAllSegmentsThatTheContactBelongByEmailAddress(request: Ucl.GetAllSegmentsThatTheContactBelongByEmailAddressRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.GetAllSegmentsThatTheContactBelongByEmailAddressError>`
- **Wire**: `GET /ucl/v2/{accountId}/contactReport/email/{emailAddress}/segments`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.GetAllSegmentsThatTheContactBelongByEmailAddressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error404"` [404] `unknown` · `"error415"` [415] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.GetAllSegmentsThatTheContactBelongByEmailAddressRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `emailAddress` | `path` | `string` | yes |

### getAllSegmentsThatTheContactBelongByExternalidAndObjectType

- **Signature**: `getAllSegmentsThatTheContactBelongByExternalidAndObjectType(request: Ucl.GetAllSegmentsThatTheContactBelongByExternalidAndObjectTypeRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.GetAllSegmentsThatTheContactBelongByExternalidAndObjectTypeError>`
- **Wire**: `GET /ucl/v2/{accountId}/contactReport/externalId/{objectType}/{externalId}/segments`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.GetAllSegmentsThatTheContactBelongByExternalidAndObjectTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error404"` [404] `unknown` · `"error415"` [415] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.GetAllSegmentsThatTheContactBelongByExternalidAndObjectTypeRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `externalId` | `path` | `string` | yes |
| `objectType` | `path` | `string` | yes |

### getAllSegmentsThatTheContactBelongById

- **Signature**: `getAllSegmentsThatTheContactBelongById(request: Ucl.GetAllSegmentsThatTheContactBelongByIdRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.GetAllSegmentsThatTheContactBelongByIdError>`
- **Wire**: `GET /ucl/v2/{accountId}/contactReport/id/{id}/segments`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.GetAllSegmentsThatTheContactBelongByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error404"` [404] `unknown` · `"error415"` [415] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.GetAllSegmentsThatTheContactBelongByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |

### getContactHistoryByEmailAddress

- **Signature**: `getContactHistoryByEmailAddress(request: Ucl.GetContactHistoryByEmailAddressRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.GetContactHistoryByEmailAddressError>`
- **Wire**: `GET /ucl/v2/{accountId}/contactReport/email/{emailAddress}/activity`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.GetContactHistoryByEmailAddressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error404"` [404] `unknown` · `"error415"` [415] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.GetContactHistoryByEmailAddressRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `emailAddress` | `path` | `string` | yes |
| `monthsOfPastData` | `query` | `string` | no |

### getContactHistoryByExternalidAndObjectType

- **Signature**: `getContactHistoryByExternalidAndObjectType(request: Ucl.GetContactHistoryByExternalidAndObjectTypeRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.GetContactHistoryByExternalidAndObjectTypeError>`
- **Wire**: `GET /ucl/v2/{accountId}/contactReport/externalId/{objectType}/{externalId}/activity`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.GetContactHistoryByExternalidAndObjectTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error404"` [404] `unknown` · `"error415"` [415] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.GetContactHistoryByExternalidAndObjectTypeRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `externalId` | `path` | `string` | yes |
| `objectType` | `path` | `string` | yes |
| `monthsOfPastData` | `query` | `string` | no |

### getContactHistoryById

- **Signature**: `getContactHistoryById(request: Ucl.GetContactHistoryByIdRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.GetContactHistoryByIdError>`
- **Wire**: `GET /ucl/v2/{accountId}/contactReport/id/{id}/activity`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.GetContactHistoryByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error404"` [404] `unknown` · `"error415"` [415] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.GetContactHistoryByIdRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |
| `monthsOfPastData` | `query` | `string` | no |

### getContactInTheActOnContactsListByCookieId

- **Signature**: `getContactInTheActOnContactsListByCookieId(request: Ucl.GetContactInTheActOnContactsListByCookieIdRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.GetContactInTheActOnContactsListByCookieIdError>`
- **Wire**: `GET /ucl/v2/{accountId}/contact/cookieId/{cookieId}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.GetContactInTheActOnContactsListByCookieIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error404"` [404] `unknown` · `"error415"` [415] `unknown` · `"error500"` [500] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.GetContactInTheActOnContactsListByCookieIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `cookieId` | `path` | `string` | yes |

### getContactInTheActOnContactsListByExternalidAndObjectType

- **Signature**: `getContactInTheActOnContactsListByExternalidAndObjectType(request: Ucl.GetContactInTheActOnContactsListByExternalidAndObjectTypeRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.GetContactInTheActOnContactsListByExternalidAndObjectTypeError>`
- **Wire**: `GET /ucl/v2/{accountId}/contact/externalId/{objectType}/{externalId}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.GetContactInTheActOnContactsListByExternalidAndObjectTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error404"` [404] `unknown` · `"error406"` [406] `unknown` · `"error415"` [415] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.GetContactInTheActOnContactsListByExternalidAndObjectTypeRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `externalId` | `path` | `string` | yes |
| `objectType` | `path` | `string` | yes |

### getContactInTheActOnContactsListById

- **Signature**: `getContactInTheActOnContactsListById(request: Ucl.GetContactInTheActOnContactsListByIdRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.GetContactInTheActOnContactsListByIdError>`
- **Wire**: `GET /ucl/v2/{accountId}/contact/id/{id}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.GetContactInTheActOnContactsListByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error404"` [404] `unknown` · `"error406"` [406] `unknown` · `"error415"` [415] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.GetContactInTheActOnContactsListByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |

### getContactsFromASegment

- **Signature**: `getContactsFromASegment(request: Ucl.GetContactsFromASegmentRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.GetContactsFromASegmentError>`
- **Wire**: `GET /ucl/v2/{accountId}/segment/{segmentId}/contacts`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.GetContactsFromASegmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error404"` [404] `unknown` · `"error415"` [415] `unknown` · `"error500"` [500] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.GetContactsFromASegmentRequest` (4):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes | — |
| `segmentId` | `path` | `string` | yes | — |
| `page` | `query` | `number` | no | `0` |
| `pageSize` | `query` | `number` | no | `50` |

### getContactsFromTheActOnContactsList

- **Signature**: `getContactsFromTheActOnContactsList(request: Ucl.GetContactsFromTheActOnContactsListRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.GetContactsFromTheActOnContactsListError>`
- **Wire**: `GET /ucl/v2/{accountId}/contact/`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.GetContactsFromTheActOnContactsListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error406"` [406] `unknown` · `"error415"` [415] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.GetContactsFromTheActOnContactsListRequest` (7):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes | — |
| `createdAfter` | `query` | `string` | no | — |
| `createdBefore` | `query` | `string` | no | — |
| `page` | `query` | `number` | no | `0` |
| `pageSize` | `query` | `number` | no | `50` |
| `updatedAfter` | `query` | `string` | no | — |
| `updatedBefore` | `query` | `string` | no | — |

### getContactsFromTheActOnContactsListByEmailAddress

- **Signature**: `getContactsFromTheActOnContactsListByEmailAddress(request: Ucl.GetContactsFromTheActOnContactsListByEmailAddressRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.GetContactsFromTheActOnContactsListByEmailAddressError>`
- **Wire**: `GET /ucl/v2/{accountId}/contact/email/{emailAddress}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.GetContactsFromTheActOnContactsListByEmailAddressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error406"` [406] `unknown` · `"error415"` [415] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.GetContactsFromTheActOnContactsListByEmailAddressRequest` (4):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes | — |
| `emailAddress` | `path` | `string` | yes | — |
| `page` | `query` | `number` | no | `0` |
| `pageSize` | `query` | `number` | no | `2` |

### getContactsFromTheActOnContactsListSpecifyingTheFieldsToBeReturned

- **Signature**: `getContactsFromTheActOnContactsListSpecifyingTheFieldsToBeReturned(request: Ucl.GetContactsFromTheActOnContactsListSpecifyingTheFieldsToBeReturnedRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.GetContactsFromTheActOnContactsListSpecifyingTheFieldsToBeReturnedError>`
- **Wire**: `POST /ucl/v2/{accountId}/contact/byFields`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.GetContactsFromTheActOnContactsListSpecifyingTheFieldsToBeReturnedError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.GetContactsFromTheActOnContactsListSpecifyingTheFieldsToBeReturnedRequest` (8):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes | — |
| `createdAfter` | `query` | `string` | no | — |
| `createdBefore` | `query` | `string` | no | — |
| `page` | `query` | `number` | no | `0` |
| `pageSize` | `query` | `number` | no | `50` |
| `updatedAfter` | `query` | `string` | no | — |
| `updatedBefore` | `query` | `string` | no | — |
| `body` | `body` | `UclV2ContactByFieldsRequest` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `UclV2ContactByFieldsRequest` | `uclV2ContactByFieldsRequestSchema` | `src/models/ucl-v2-contact-by-fields-request.ts` |

### getImportDefinitionById

- **Signature**: `getImportDefinitionById(request: Ucl.GetImportDefinitionByIdRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.GetImportDefinitionByIdError>`
- **Wire**: `GET /ucl/v2/{accountId}/import/definition/{importDefinitionId}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.GetImportDefinitionByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error401"` [401] `unknown` · `"error404"` [404] `unknown` · `"error415"` [415] `unknown` · `"error500"` [500] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.GetImportDefinitionByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `importDefinitionId` | `path` | `string` | yes |

### getImportDefinitions

- **Signature**: `getImportDefinitions(request: Ucl.GetImportDefinitionsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.GetImportDefinitionsError>`
- **Wire**: `GET /ucl/v2/{accountId}/import/definition`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.GetImportDefinitionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error401"` [401] `unknown` · `"error415"` [415] `unknown` · `"error500"` [500] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.GetImportDefinitionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |

### getImportStatus

- **Signature**: `getImportStatus(request: Ucl.GetImportStatusRequest, options?: RequestOptions): ApiPromise<UclV2ImportStatusResponse, Ucl.GetImportStatusError>`
- **Wire**: `GET /ucl/v2/{accountId}/import/status/{importId}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `UclV2ImportStatusResponse`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.GetImportStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error401"` [401] `unknown` · `"error415"` [415] `unknown` · `"error500"` [500] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.GetImportStatusRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `importId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UclV2ImportStatusResponse` | `uclV2ImportStatusResponseSchema` | `src/models/ucl-v2-import-status-response.ts` |

### getSchema

- **Signature**: `getSchema(request: Ucl.GetSchemaRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.GetSchemaError>`
- **Wire**: `GET /ucl/v2/{accountId}/schema/`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.GetSchemaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error415"` [415] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.GetSchemaRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes | — |
| `skipHidden` | `query` | `boolean` | no | `true` |
| `skipReadOnly` | `query` | `boolean` | no | `true` |

### getSegmentById

- **Signature**: `getSegmentById(request: Ucl.GetSegmentByIdRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.GetSegmentByIdError>`
- **Wire**: `GET /ucl/v2/{accountId}/segment/{segmentId}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.GetSegmentByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error404"` [404] `unknown` · `"error415"` [415] `unknown` · `"error500"` [500] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.GetSegmentByIdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `segmentId` | `path` | `string` | yes |

### getSegments

- **Signature**: `getSegments(request: Ucl.GetSegmentsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.GetSegmentsError>`
- **Wire**: `GET /ucl/v2/{accountId}/segment/`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.GetSegmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error415"` [415] `unknown` · `"error500"` [500] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.GetSegmentsRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes | — |
| `page` | `query` | `number` | no | `0` |
| `pageSize` | `query` | `number` | no | `50` |

### importContacts

- **Signature**: `importContacts(request: Ucl.ImportContactsRequest, options?: RequestOptions): ApiPromise<UclV2ImportContactsResponse, Ucl.ImportContactsError>`
- **Wire**: `POST /ucl/v2/{accountId}/import/contacts/{importDefinitionId}`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UclV2ImportContactsResponse`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.ImportContactsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"uclV2ImportContacts400ErrorImportContacts"` [400] `UclV2ImportContacts400ErrorImportContacts` · `"error401"` [401] `unknown` · `"error403"` [403] `unknown` · `"error413"` [413] `unknown` · `"error415"` [415] `unknown` · `"error500"` [500] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.ImportContactsRequest` (4):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `number` | yes | — |
| `importDefinitionId` | `path` | `number` | yes | — |
| `cleanupImportDefinition` | `query` | `boolean` | no | `false` |
| `body` | `body` | `UclV2ImportContactsRequest` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `UclV2ImportContactsRequest` | `uclV2ImportContactsRequestSchema` | `src/models/ucl-v2-import-contacts-request.ts` |
| `UclV2ImportContactsResponse` | `uclV2ImportContactsResponseSchema` | `src/models/ucl-v2-import-contacts-response.ts` |
| `UclV2ImportContacts400ErrorImportContacts` | `uclV2ImportContacts400ErrorImportContactsSchema` | `src/models/ucl-v2-import-contacts400-error-import-contacts.ts` |

### removeContactsFromDirectSelectSegment

- **Signature**: `removeContactsFromDirectSelectSegment(request: Ucl.RemoveContactsFromDirectSelectSegmentRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.RemoveContactsFromDirectSelectSegmentError>`
- **Wire**: `DELETE /ucl/v2/{accountId}/segment/{segmentId}/contacts`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.RemoveContactsFromDirectSelectSegmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error415"` [415] `unknown` · `"error500"` [500] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.RemoveContactsFromDirectSelectSegmentRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `segmentId` | `path` | `string` | yes |
| `body` | `body` | `UclV2SegmentContactsRequestRemoveContactsFromDirectSelectSegment` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UclV2SegmentContactsRequestRemoveContactsFromDirectSelectSegment` | `uclV2SegmentContactsRequestRemoveContactsFromDirectSelectSegmentSchema` | `src/models/ucl-v2-segment-contacts-request-remove-contacts-from-direct-select-segment.ts` |

### removeContactsFromDirectSelectSegmentByEmail

- **Signature**: `removeContactsFromDirectSelectSegmentByEmail(request: Ucl.RemoveContactsFromDirectSelectSegmentByEmailRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.RemoveContactsFromDirectSelectSegmentByEmailError>`
- **Wire**: `DELETE /ucl/v2/{accountId}/segment/{segmentId}/email/contact`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.RemoveContactsFromDirectSelectSegmentByEmailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error404"` [404] `unknown` · `"error415"` [415] `unknown` · `"error500"` [500] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.RemoveContactsFromDirectSelectSegmentByEmailRequest` (4):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes | — |
| `segmentId` | `path` | `string` | yes | — |
| `email` | `query` | `string` | yes | — |
| `policy` | `query` | `string` | no | `"OLDEST_CONTACT"` |

### removeContactsFromDirectSelectSegmentByExternalId

- **Signature**: `removeContactsFromDirectSelectSegmentByExternalId(request: Ucl.RemoveContactsFromDirectSelectSegmentByExternalIdRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.RemoveContactsFromDirectSelectSegmentByExternalIdError>`
- **Wire**: `DELETE /ucl/v2/{accountId}/segment/{segmentId}/externalId/contacts`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.RemoveContactsFromDirectSelectSegmentByExternalIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error415"` [415] `unknown` · `"error500"` [500] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.RemoveContactsFromDirectSelectSegmentByExternalIdRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `segmentId` | `path` | `string` | yes |
| `body` | `body` | `UclV2SegmentExternalIdContactsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UclV2SegmentExternalIdContactsRequest` | `uclV2SegmentExternalIdContactsRequestSchema` | `src/models/ucl-v2-segment-external-id-contacts-request.ts` |

### testApi

- **Signature**: `testApi(request: Ucl.TestApiRequest, options?: RequestOptions): ApiPromise<UclV2UclV2ImportContactsResponse, Ucl.TestApiError>`
- **Wire**: `POST /ucl/v2/ucl/v2/{accountId}/import/contacts/{importDefinitionId}`
- **Auth**: `sec0`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UclV2UclV2ImportContactsResponse`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.TestApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.TestApiRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | — | `number` | yes |
| `importDefinitionId` | `path` | — | `number` | yes |
| `rawBody` | `form` | `RAW_BODY` | `string` | no |
| `filter` | `form` | — | `Filter` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Filter` | `filterSchema` | `src/models/filter.ts` |
| `UclV2UclV2ImportContactsResponse` | `uclV2UclV2ImportContactsResponseSchema` | `src/models/ucl-v2-ucl-v2-import-contacts-response.ts` |

### updateAnImportDefinition

- **Signature**: `updateAnImportDefinition(request: Ucl.UpdateAnImportDefinitionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.UpdateAnImportDefinitionError>`
- **Wire**: `PUT /ucl/v2/{accountId}/import/definition/{importDefinitionId}`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.UpdateAnImportDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.UpdateAnImportDefinitionRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `number` | yes |
| `importDefinitionId` | `path` | `string` | yes |
| `body` | `body` | `UclV2ImportDefinitionRequestUpdateAnImportDefinition` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UclV2ImportDefinitionRequestUpdateAnImportDefinition` | `uclV2ImportDefinitionRequestUpdateAnImportDefinitionSchema` | `src/models/ucl-v2-import-definition-request-update-an-import-definition.ts` |

### updateContactInTheActOnContactsListByExternalidObjecttypeFallbackToEmailMatch

- **Signature**: `updateContactInTheActOnContactsListByExternalidObjecttypeFallbackToEmailMatch(request: Ucl.UpdateContactInTheActOnContactsListByExternalidObjecttypeFallbackToEmailMatchRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.UpdateContactInTheActOnContactsListByExternalidObjecttypeFallbackToEmailMatchError>`
- **Wire**: `PUT /ucl/v2/{accountId}/contact/externalId/{objectType}/{externalId}`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.UpdateContactInTheActOnContactsListByExternalidObjecttypeFallbackToEmailMatchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error406"` [406] `unknown` · `"error415"` [415] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.UpdateContactInTheActOnContactsListByExternalidObjecttypeFallbackToEmailMatchRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes | — |
| `externalId` | `path` | `string` | yes | — |
| `objectType` | `path` | `string` | yes | — |
| `upsertContactPolicy` | `query` | `UpsertContactPolicy` | no | `UpsertContactPolicy.OldestContact` |
| `body` | `body` | `UclV2ContactExternalIdExternalIdRequest` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpsertContactPolicy` | `upsertContactPolicySchema` | `src/models/upsert-contact-policy.ts` |
| `UclV2ContactExternalIdExternalIdRequest` | `uclV2ContactExternalIdExternalIdRequestSchema` | `src/models/ucl-v2-contact-external-id-external-id-request.ts` |

### updateContactInTheActOnContactsListById

- **Signature**: `updateContactInTheActOnContactsListById(request: Ucl.UpdateContactInTheActOnContactsListByIdRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.UpdateContactInTheActOnContactsListByIdError>`
- **Wire**: `PUT /ucl/v2/{accountId}/contact/id/{id}`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.UpdateContactInTheActOnContactsListByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error404"` [404] `unknown` · `"error406"` [406] `unknown` · `"error415"` [415] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.UpdateContactInTheActOnContactsListByIdRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |
| `body` | `body` | `UclV2ContactIdRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UclV2ContactIdRequest` | `uclV2ContactIdRequestSchema` | `src/models/ucl-v2-contact-id-request.ts` |

### updateContactsInTheActOnContactsListByEmailAddress

- **Signature**: `updateContactsInTheActOnContactsListByEmailAddress(request: Ucl.UpdateContactsInTheActOnContactsListByEmailAddressRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.UpdateContactsInTheActOnContactsListByEmailAddressError>`
- **Wire**: `PUT /ucl/v2/{accountId}/contact/email/{emailAddress}`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.UpdateContactsInTheActOnContactsListByEmailAddressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error406"` [406] `unknown` · `"error415"` [415] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.UpdateContactsInTheActOnContactsListByEmailAddressRequest` (4):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes | — |
| `emailAddress` | `path` | `string` | yes | — |
| `upsertContactPolicy` | `query` | `UpsertContactPolicy` | no | `UpsertContactPolicy.OldestContact` |
| `body` | `body` | `UclV2ContactEmailRequest` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpsertContactPolicy` | `upsertContactPolicySchema` | `src/models/upsert-contact-policy.ts` |
| `UclV2ContactEmailRequest` | `uclV2ContactEmailRequestSchema` | `src/models/ucl-v2-contact-email-request.ts` |

### updateFielddefinition

- **Signature**: `updateFielddefinition(request: Ucl.UpdateFielddefinitionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.UpdateFielddefinitionError>`
- **Wire**: `PUT /ucl/v2/{accountId}/schema/field/{fieldId}`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.UpdateFielddefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error415"` [415] `unknown` · `"error500"` [500] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.UpdateFielddefinitionRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `fieldId` | `path` | `string` | yes |
| `body` | `body` | `UclV2SchemaFieldRequestUpdateFielddefinition` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UclV2SchemaFieldRequestUpdateFielddefinition` | `uclV2SchemaFieldRequestUpdateFielddefinitionSchema` | `src/models/ucl-v2-schema-field-request-update-fielddefinition.ts` |

### updateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdated

- **Signature**: `updateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdated(request: Ucl.UpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdatedRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ucl.UpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdatedError>`
- **Wire**: `PUT /ucl/v2/{accountId}/segment/{segmentId}`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Ucl.UpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdatedError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"error403"` [403] `unknown` · `"error404"` [404] `unknown` · `"error415"` [415] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ucl.UpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdatedRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `accountId` | `path` | `string` | yes |
| `segmentId` | `path` | `string` | yes |
| `body` | `body` | `UclV2SegmentRequestUpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdated` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UclV2SegmentRequestUpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdated` | `uclV2SegmentRequestUpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdatedSchema` | `src/models/ucl-v2-segment-request-update-segment-if-its-adirect-select-segment-only-the-name-can-be-updated.ts` |

