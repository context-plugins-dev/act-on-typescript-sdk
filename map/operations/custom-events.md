<!-- Generated file — do not edit; regenerated with the SDK. -->

# CustomEvents — operations

Accessor: `client.customEvents` · Source: `src/resources/custom-events.ts` · 2 operations · Request types: namespace `CustomEvents`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act-on`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getUploadCustomEventStatus

- **Signature**: `getUploadCustomEventStatus(request: CustomEvents.GetUploadCustomEventStatusRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /api/1/customevents/{id}/status`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `CustomEvents.GetUploadCustomEventStatusRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### uploadCustomEvents

- **Signature**: `uploadCustomEvents(request?: CustomEvents.UploadCustomEventsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `POST /api/1/customevents`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `CustomEvents.UploadCustomEventsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Api1CustomeventsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1CustomeventsRequest` | `api1CustomeventsRequestSchema` | `src/models/api1-customevents-request.ts` |

