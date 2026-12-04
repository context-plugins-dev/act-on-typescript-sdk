<!-- Generated file — do not edit; regenerated with the SDK. -->

# List — operations

Accessor: `client.list` · Source: `src/resources/list.ts` · 21 operations · Request and error types: namespace `List`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act-on`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addAContact

- **Signature**: `addAContact(request: List.AddAContactRequest, options?: RequestOptions): ApiPromise<Api1ListRecordResponseAddAContact, List.AddAContactError>`
- **Wire**: `POST /api/1/list/{listid}/record`
- **Auth**: `sec0`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Api1ListRecordResponseAddAContact`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `List.AddAContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `unknown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `List.AddAContactRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `listid` | `path` | — | `string` | yes |
| `rawBody` | `form` | `RAW_BODY` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1ListRecordResponseAddAContact` | `api1ListRecordResponseAddAContactSchema` | `src/models/api1-list-record-response-add-acontact.ts` |

### createANewList

- **Signature**: `createANewList(request?: List.CreateANewListRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `POST /api/1/list`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `List.CreateANewListRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Api1ListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1ListRequest` | `api1ListRequestSchema` | `src/models/api1-list-request.ts` |

### deleteAContact

- **Signature**: `deleteAContact(request: List.DeleteAContactRequest, options?: RequestOptions): ApiPromise<Api1ListRecordResponse, List.DeleteAContactError>`
- **Wire**: `DELETE /api/1/list/{listid}/record/{recordid}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Api1ListRecordResponse`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `List.DeleteAContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1ListRecord400ErrorModel"` [400] `Api1ListRecord400ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `List.DeleteAContactRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `listid` | `path` | `string` | yes |
| `recordid` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1ListRecordResponse` | `api1ListRecordResponseSchema` | `src/models/api1-list-record-response.ts` |
| `Api1ListRecord400ErrorModel` | `api1ListRecord400ErrorModelSchema` | `src/models/api1-list-record400-error-model.ts` |

### deleteAList

- **Signature**: `deleteAList(request: List.DeleteAListRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `DELETE /api/1/list/{listid}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `List.DeleteAListRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `listid` | `path` | `string` | yes |

### deleteRecordsFromAList

- **Signature**: `deleteRecordsFromAList(request: List.DeleteRecordsFromAListRequest, options?: RequestOptions): ApiPromise<Api1ListRecordResponseDeleteRecordsFromAList, ApiError>`
- **Wire**: `DELETE /api/1/list/{listid}/record`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Api1ListRecordResponseDeleteRecordsFromAList`
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `List.DeleteRecordsFromAListRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `listid` | `path` | `string` | yes |
| `contactids` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1ListRecordResponseDeleteRecordsFromAList` | `api1ListRecordResponseDeleteRecordsFromAListSchema` | `src/models/api1-list-record-response-delete-records-from-alist.ts` |

### downloadList

- **Signature**: `downloadList(request: List.DownloadListRequest, options?: RequestOptions): ApiPromise<Api1ListResponse, ApiError>`
- **Wire**: `GET /api/1/list/{listid}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Api1ListResponse`
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `List.DownloadListRequest` (10):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `listid` | `path` | `string` | yes | — |
| `count` | `query` | `number` | no | — |
| `offset` | `query` | `number` | no | `0` |
| `modbefore` | `query` | `string` | no | — |
| `modafter` | `query` | `string` | no | — |
| `createdbefore` | `query` | `string` | no | — |
| `createdafter` | `query` | `string` | no | — |
| `fields` | `query` | `string` | no | — |
| `datequalifiers` | `query` | `string` | no | — |
| `responseformat` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1ListResponse` | `api1ListResponseSchema` | `src/models/api1-list-response.ts` |

### getContactFromListBasedOnCookieIdOrEMail

- **Signature**: `getContactFromListBasedOnCookieIdOrEMail(request: List.GetContactFromListBasedOnCookieIdOrEMailRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, List.GetContactFromListBasedOnCookieIdOrEMailError>`
- **Wire**: `GET /api/1/list/lookup/{listid}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `List.GetContactFromListBasedOnCookieIdOrEMailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `List.GetContactFromListBasedOnCookieIdOrEMailRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `listid` | `path` | `string` | yes |
| `email` | `query` | `string` | no |
| `cookieid` | `query` | `string` | no |

### getContactHistoryAndScore

- **Signature**: `getContactHistoryAndScore(request: List.GetContactHistoryAndScoreRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /api/1/list/{listid}/record/{recordid}/facts`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `List.GetContactHistoryAndScoreRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `listid` | `path` | `string` | yes |
| `recordid` | `path` | `string` | yes |

### getContactRecord

- **Signature**: `getContactRecord(request: List.GetContactRecordRequest, options?: RequestOptions): ApiPromise<string[], List.GetContactRecordError>`
- **Wire**: `GET /api/1/list/{listid}/record/{recordid}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActOnError` with `kind: "api"`, an instance of `List.GetContactRecordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1ListRecord400ErrorModel"` [400] `Api1ListRecord400ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `List.GetContactRecordRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `listid` | `path` | `string` | yes |
| `recordid` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1ListRecord400ErrorModel` | `api1ListRecord400ErrorModelSchema` | `src/models/api1-list-record400-error-model.ts` |

### getContactRecordIdBasedOnCookieValue

- **Signature**: `getContactRecordIdBasedOnCookieValue(request?: List.GetContactRecordIdBasedOnCookieValueRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /api/1/list/lookup`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `List.GetContactRecordIdBasedOnCookieValueRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `cookie` | `query` | `string` | no |

### getHardBounceList

- **Signature**: `getHardBounceList(request?: List.GetHardBounceListRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /api/1/list/hardbounce`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `List.GetHardBounceListRequest` (4):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `count` | `query` | `string` | no | — |
| `offset` | `query` | `string` | no | `"0"` |
| `createdbefore` | `query` | `string` | no | — |
| `createdafter` | `query` | `string` | no | — |

### getListOfActOnAssets

- **Signature**: `getListOfActOnAssets(request?: List.GetListOfActOnAssetsRequest, options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `GET /api/1/list`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `List.GetListOfActOnAssetsRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `listingtype` | `query` | `string` | no | — |
| `count` | `query` | `number` | no | — |
| `offset` | `query` | `number` | no | `0` |

### getListUploadStatus

- **Signature**: `getListUploadStatus(request: List.GetListUploadStatusRequest, options?: RequestOptions): ApiPromise<Api1ListStatusResponse, List.GetListUploadStatusError>`
- **Wire**: `GET /api/1/list/{jobid}/status`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Api1ListStatusResponse`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `List.GetListUploadStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1ListStatus400ErrorGetListUploadStatus"` [400] `Api1ListStatus400ErrorGetListUploadStatus` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `List.GetListUploadStatusRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `jobid` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1ListStatusResponse` | `api1ListStatusResponseSchema` | `src/models/unions/api1-list-status-response.ts` |
| `Api1ListStatus400ErrorGetListUploadStatus` | `api1ListStatus400ErrorGetListUploadStatusSchema` | `src/models/api1-list-status400-error-get-list-upload-status.ts` |

### getOptOutList

- **Signature**: `getOptOutList(request?: List.GetOptOutListRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /api/1/list/optout`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `List.GetOptOutListRequest` (4):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `count` | `query` | `number` | no | — |
| `offset` | `query` | `number` | no | `0` |
| `createdbefore` | `query` | `string` | no | — |
| `createdafter` | `query` | `string` | no | — |

### getRejectedRecordsFromAnUpload

- **Signature**: `getRejectedRecordsFromAnUpload(request?: List.GetRejectedRecordsFromAnUploadRequest, options?: RequestOptions): ApiPromise<undefined, List.GetRejectedRecordsFromAnUploadError>`
- **Wire**: `GET /api/1/list/rejectedUploadRecords`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ActOnError` with `kind: "api"`, an instance of `List.GetRejectedRecordsFromAnUploadError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `List.GetRejectedRecordsFromAnUploadRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `filename` | `query` | `string` | no |

### getSpamComplaintList

- **Signature**: `getSpamComplaintList(request?: List.GetSpamComplaintListRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /api/1/list/spamcomplaint`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `List.GetSpamComplaintListRequest` (4):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `count` | `query` | `number` | no | — |
| `offset` | `query` | `number` | no | `0` |
| `createdbefore` | `query` | `string` | no | — |
| `createdafter` | `query` | `string` | no | — |

### removeOptOuts1

- **Signature**: `removeOptOuts1(request?: List.RemoveOptOuts1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `PUT /api/1/list/optin`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `List.RemoveOptOuts1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Api1ListOptinRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1ListOptinRequest` | `api1ListOptinRequestSchema` | `src/models/api1-list-optin-request.ts` |

### updateAContactByRecordId

- **Signature**: `updateAContactByRecordId(request: List.UpdateAContactByRecordIdRequest, options?: RequestOptions): ApiPromise<Api1ListRecordResponse, List.UpdateAContactByRecordIdError>`
- **Wire**: `PUT /api/1/list/{listid}/record/{recordid}`
- **Auth**: `sec0`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Api1ListRecordResponse`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `List.UpdateAContactByRecordIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1ListRecord400ErrorModel"` [400] `Api1ListRecord400ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `List.UpdateAContactByRecordIdRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `listid` | `path` | — | `string` | yes |
| `recordid` | `path` | — | `string` | yes |
| `returncontact` | `query` | — | `string` | no |
| `rawBody` | `form` | `RAW_BODY` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1ListRecordResponse` | `api1ListRecordResponseSchema` | `src/models/api1-list-record-response.ts` |
| `Api1ListRecord400ErrorModel` | `api1ListRecord400ErrorModelSchema` | `src/models/api1-list-record400-error-model.ts` |

### updateOptoutList

- **Signature**: `updateOptoutList(request?: List.UpdateOptoutListRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `PUT /api/1/list/optout`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `List.UpdateOptoutListRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Api1ListOptoutRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1ListOptoutRequest` | `api1ListOptoutRequestSchema` | `src/models/api1-list-optout-request.ts` |

### updateOrMergeAList

- **Signature**: `updateOrMergeAList(request: List.UpdateOrMergeAListRequest, options?: RequestOptions): ApiPromise<Api1ListResponseUpdateOrMergeAList, List.UpdateOrMergeAListError>`
- **Wire**: `PUT /api/1/list/{listid}`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Api1ListResponseUpdateOrMergeAList`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `List.UpdateOrMergeAListError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1ListResponseUpdateOrMergeAListOneOf"` [400] `Api1ListResponseUpdateOrMergeAListOneOf` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `List.UpdateOrMergeAListRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `listid` | `path` | `string` | yes |
| `body` | `body` | `Api1ListRequestUpdateOrMergeAList` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1ListRequestUpdateOrMergeAList` | `api1ListRequestUpdateOrMergeAListSchema` | `src/models/api1-list-request-update-or-merge-alist.ts` |
| `Api1ListResponseUpdateOrMergeAList` | `api1ListResponseUpdateOrMergeAListSchema` | `src/models/api1-list-response-update-or-merge-alist.ts` |
| `Api1ListResponseUpdateOrMergeAListOneOf` | `api1ListResponseUpdateOrMergeAListOneOfSchema` | `src/models/unions/api1-list-response-update-or-merge-alist-one-of.ts` |

### upsertAContactRecordByEmail

- **Signature**: `upsertAContactRecordByEmail(request: List.UpsertAContactRecordByEmailRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `PUT /api/1/list/{listid}/record`
- **Auth**: `sec0`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `List.UpsertAContactRecordByEmailRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `listid` | `path` | — | `string` | yes |
| `email` | `query` | — | `string` | no |
| `rawBody` | `form` | `RAW_BODY` | `string` | no |

