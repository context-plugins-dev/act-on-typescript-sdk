<!-- Generated file — do not edit; regenerated with the SDK. -->

# Media — operations

Accessor: `client.media` · Source: `src/resources/media.ts` · 9 operations · Request and error types: namespace `Media`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act-on`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addAMediaFile

- **Signature**: `addAMediaFile(request?: Media.AddAMediaFileRequest, options?: RequestOptions): ApiPromise<Api1MediaResponseWithStatus, Media.AddAMediaFileError>`
- **Wire**: `POST /api/1/media`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Api1MediaResponseWithStatus`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Media.AddAMediaFileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1Media403ErrorAddAMediaFile"` [403] `Api1Media403ErrorAddAMediaFile` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Media.AddAMediaFileRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Api1MediaRequestAddAMediaFile` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1MediaRequestAddAMediaFile` | `api1MediaRequestAddAMediaFileSchema` | `src/models/api1-media-request-add-amedia-file.ts` |
| `Api1MediaResponseWithStatus` | `api1MediaResponseWithStatusSchema` | `src/models/api1-media-response-with-status.ts` |
| `Api1Media403ErrorAddAMediaFile` | `api1Media403ErrorAddAMediaFileSchema` | `src/models/api1-media403-error-add-amedia-file.ts` |

### deleteAMediaObject

- **Signature**: `deleteAMediaObject(request: Media.DeleteAMediaObjectRequest, options?: RequestOptions): ApiPromise<Api1MediaResponseDeleteAMediaObject, Media.DeleteAMediaObjectError>`
- **Wire**: `DELETE /api/1/media/{id}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Api1MediaResponseDeleteAMediaObject`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Media.DeleteAMediaObjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1Media404ErrorDeleteAMediaObject"` [404] `Api1Media404ErrorDeleteAMediaObject` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Media.DeleteAMediaObjectRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1MediaResponseDeleteAMediaObject` | `api1MediaResponseDeleteAMediaObjectSchema` | `src/models/api1-media-response-delete-amedia-object.ts` |
| `Api1Media404ErrorDeleteAMediaObject` | `api1Media404ErrorDeleteAMediaObjectSchema` | `src/models/api1-media404-error-delete-amedia-object.ts` |

### getAMediaTimelineReport

- **Signature**: `getAMediaTimelineReport(request: Media.GetAMediaTimelineReportRequest, options?: RequestOptions): ApiPromise<Api1MediaReportTimelineResponse[], Media.GetAMediaTimelineReportError>`
- **Wire**: `GET /api/1/media/{id}/report/timeline`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Api1MediaReportTimelineResponse[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Media.GetAMediaTimelineReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1MediaReportTimeline400ErrorGetAMediaTimelineReport"` [400] `Api1MediaReportTimeline400ErrorGetAMediaTimelineReport` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Media.GetAMediaTimelineReportRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1MediaReportTimelineResponse` | `api1MediaReportTimelineResponseSchema` | `src/models/api1-media-report-timeline-response.ts` |
| `Api1MediaReportTimeline400ErrorGetAMediaTimelineReport` | `api1MediaReportTimeline400ErrorGetAMediaTimelineReportSchema` | `src/models/api1-media-report-timeline400-error-get-amedia-timeline-report.ts` |

### getAMediaViewReport

- **Signature**: `getAMediaViewReport(request: Media.GetAMediaViewReportRequest, options?: RequestOptions): ApiPromise<Api1MediaReportViewsResponse[], Media.GetAMediaViewReportError>`
- **Wire**: `GET /api/1/media/{id}/report/views`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Api1MediaReportViewsResponse[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Media.GetAMediaViewReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1MediaReportViews400ErrorGetAMediaViewReport"` [400] `Api1MediaReportViews400ErrorGetAMediaViewReport` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Media.GetAMediaViewReportRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1MediaReportViewsResponse` | `api1MediaReportViewsResponseSchema` | `src/models/api1-media-report-views-response.ts` |
| `Api1MediaReportViews400ErrorGetAMediaViewReport` | `api1MediaReportViews400ErrorGetAMediaViewReportSchema` | `src/models/api1-media-report-views400-error-get-amedia-view-report.ts` |

### getMediaFile

- **Signature**: `getMediaFile(request: Media.GetMediaFileRequest, options?: RequestOptions): ApiPromise<Api1MediaResponseGetMediaFile, ApiError>`
- **Wire**: `GET /api/1/media/{id}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Api1MediaResponseGetMediaFile`
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Media.GetMediaFileRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1MediaResponseGetMediaFile` | `api1MediaResponseGetMediaFileSchema` | `src/models/api1-media-response-get-media-file.ts` |

### getMediaList

- **Signature**: `getMediaList(options?: RequestOptions): ApiPromise<Api1MediaResponse[], ApiError>`
- **Wire**: `GET /api/1/media/`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Api1MediaResponse[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1MediaResponse` | `api1MediaResponseSchema` | `src/models/api1-media-response.ts` |

### getMediaMessageReport

- **Signature**: `getMediaMessageReport(request: Media.GetMediaMessageReportRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /api/1/media/{id}/report/messages`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Media.GetMediaMessageReportRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### getMediaReport

- **Signature**: `getMediaReport(request: Media.GetMediaReportRequest, options?: RequestOptions): ApiPromise<Api1MediaReportResponse, Media.GetMediaReportError>`
- **Wire**: `GET /api/1/media/{id}/report/`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Api1MediaReportResponse`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Media.GetMediaReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1MediaReport400ErrorGetMediaReport"` [400] `Api1MediaReport400ErrorGetMediaReport` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Media.GetMediaReportRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1MediaReportResponse` | `api1MediaReportResponseSchema` | `src/models/api1-media-report-response.ts` |
| `Api1MediaReport400ErrorGetMediaReport` | `api1MediaReport400ErrorGetMediaReportSchema` | `src/models/api1-media-report400-error-get-media-report.ts` |

### updateMediaFile

- **Signature**: `updateMediaFile(request: Media.UpdateMediaFileRequest, options?: RequestOptions): ApiPromise<Api1MediaResponseWithStatus, Media.UpdateMediaFileError>`
- **Wire**: `PUT /api/1/media/{id}`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Api1MediaResponseWithStatus`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Media.UpdateMediaFileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1Media400ErrorUpdateMediaFile"` [400] `Api1Media400ErrorUpdateMediaFile` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Media.UpdateMediaFileRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `Api1MediaRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1MediaRequest` | `api1MediaRequestSchema` | `src/models/api1-media-request.ts` |
| `Api1MediaResponseWithStatus` | `api1MediaResponseWithStatusSchema` | `src/models/api1-media-response-with-status.ts` |
| `Api1Media400ErrorUpdateMediaFile` | `api1Media400ErrorUpdateMediaFileSchema` | `src/models/api1-media400-error-update-media-file.ts` |

