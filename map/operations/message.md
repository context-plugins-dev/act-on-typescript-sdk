<!-- Generated file — do not edit; regenerated with the SDK. -->

# Message — operations

Accessor: `client.message` · Source: `src/resources/message.ts` · 10 operations · Request and error types: namespace `Message`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act-on`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addNewTemplateOrDraftMessage

- **Signature**: `addNewTemplateOrDraftMessage(request?: Message.AddNewTemplateOrDraftMessageRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `POST /api/1/message`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Message.AddNewTemplateOrDraftMessageRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Api1MessageRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1MessageRequest` | `api1MessageRequestSchema` | `src/models/api1-message-request.ts` |

### deleteAMessage

- **Signature**: `deleteAMessage(request: Message.DeleteAMessageRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `DELETE /api/1/message/{id}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Message.DeleteAMessageRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### getMessageHtmlContents

- **Signature**: `getMessageHtmlContents(request: Message.GetMessageHtmlContentsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /api/1/message/{id}/{recid}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Message.GetMessageHtmlContentsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `recid` | `path` | `string` | yes |

### getMessageList

- **Signature**: `getMessageList(request?: Message.GetMessageListRequest, options?: RequestOptions): ApiPromise<Api1MessageResponse, ApiError>`
- **Wire**: `GET /api/1/message?`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Api1MessageResponse`
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Message.GetMessageListRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `type` | `query` | `string` | no |
| `count` | `query` | `string` | no |
| `offset` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1MessageResponse` | `api1MessageResponseSchema` | `src/models/api1-message-response.ts` |

### getMessageReport

- **Signature**: `getMessageReport(request: Message.GetMessageReportRequest, options?: RequestOptions): ApiPromise<Api1MessageReportResponse, Message.GetMessageReportError>`
- **Wire**: `GET /api/1/message/{id}/report`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Api1MessageReportResponse`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Message.GetMessageReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1MessageReport400ErrorModel"` [400] `Api1MessageReport400ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Message.GetMessageReportRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1MessageReportResponse` | `api1MessageReportResponseSchema` | `src/models/api1-message-report-response.ts` |
| `Api1MessageReport400ErrorModel` | `api1MessageReport400ErrorModelSchema` | `src/models/api1-message-report400-error-model.ts` |

### getMessageReportByTimePeriod

- **Signature**: `getMessageReportByTimePeriod(request?: Message.GetMessageReportByTimePeriodRequest, options?: RequestOptions): ApiPromise<unknown, Message.GetMessageReportByTimePeriodError>`
- **Wire**: `GET /api/1/message/report`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Message.GetMessageReportByTimePeriodError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1MessageReport400ErrorModel"` [400] `Api1MessageReport400ErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Message.GetMessageReportByTimePeriodRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `period` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1MessageReport400ErrorModel` | `api1MessageReport400ErrorModelSchema` | `src/models/api1-message-report400-error-model.ts` |

### getMessageReportDrilldown

- **Signature**: `getMessageReportDrilldown(request: Message.GetMessageReportDrilldownRequest, options?: RequestOptions): ApiPromise<Api1MessageReportResponseGetMessageReportDrilldown, Message.GetMessageReportDrilldownError>`
- **Wire**: `GET /api/1/message/{id}/report/{drilldown}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Api1MessageReportResponseGetMessageReportDrilldown`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Message.GetMessageReportDrilldownError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1MessageReport400ErrorModel"` [400] `Api1MessageReport400ErrorModel` · `"api1MessageReport404ErrorGetMessageReportDrilldown"` [404] `Api1MessageReport404ErrorGetMessageReportDrilldown` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Message.GetMessageReportDrilldownRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `drilldown` | `path` | `string` | yes |
| `count` | `query` | `string` | no |
| `offset` | `query` | `string` | no |
| `responseformat` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1MessageReportResponseGetMessageReportDrilldown` | `api1MessageReportResponseGetMessageReportDrilldownSchema` | `src/models/api1-message-report-response-get-message-report-drilldown.ts` |
| `Api1MessageReport400ErrorModel` | `api1MessageReport400ErrorModelSchema` | `src/models/api1-message-report400-error-model.ts` |
| `Api1MessageReport404ErrorGetMessageReportDrilldown` | `api1MessageReport404ErrorGetMessageReportDrilldownSchema` | `src/models/api1-message-report404-error-get-message-report-drilldown.ts` |

### resendAMessage

- **Signature**: `resendAMessage(request: Message.ResendAMessageRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `PUT /api/1/message/{msgid}/send`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Message.ResendAMessageRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `msgid` | `path` | `string` | yes |
| `body` | `body` | `Api1MessageSendRequestResendAMessage` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1MessageSendRequestResendAMessage` | `api1MessageSendRequestResendAMessageSchema` | `src/models/api1-message-send-request-resend-amessage.ts` |

### sendAMessage

- **Signature**: `sendAMessage(request: Message.SendAMessageRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Message.SendAMessageError>`
- **Wire**: `POST /api/1/message/{msgid}/send`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Message.SendAMessageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Message.SendAMessageRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `msgid` | `path` | `string` | yes |
| `body` | `body` | `Api1MessageSendRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1MessageSendRequest` | `api1MessageSendRequestSchema` | `src/models/api1-message-send-request.ts` |

### updateTemplateOrDraftMessage

- **Signature**: `updateTemplateOrDraftMessage(request: Message.UpdateTemplateOrDraftMessageRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `PUT /api/1/message/{id}`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Message.UpdateTemplateOrDraftMessageRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `Api1MessageRequestUpdateTemplateOrDraftMessage` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1MessageRequestUpdateTemplateOrDraftMessage` | `api1MessageRequestUpdateTemplateOrDraftMessageSchema` | `src/models/api1-message-request-update-template-or-draft-message.ts` |

