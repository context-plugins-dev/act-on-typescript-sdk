<!-- Generated file — do not edit; regenerated with the SDK. -->

# Medialink — operations

Accessor: `client.medialink` · Source: `src/resources/medialink.ts` · 1 operation · Request and error types: namespace `Medialink`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act-on`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addAMediaLink

- **Signature**: `addAMediaLink(request?: Medialink.AddAMediaLinkRequest, options?: RequestOptions): ApiPromise<unknown, Medialink.AddAMediaLinkError>`
- **Wire**: `POST /api/1/medialink`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Medialink.AddAMediaLinkError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"api1Medialink400ErrorAddAMediaLink"` [400] `Api1Medialink400ErrorAddAMediaLink` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Medialink.AddAMediaLinkRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Api1MedialinkRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1MedialinkRequest` | `api1MedialinkRequestSchema` | `src/models/api1-medialink-request.ts` |
| `Api1Medialink400ErrorAddAMediaLink` | `api1Medialink400ErrorAddAMediaLinkSchema` | `src/models/api1-medialink400-error-add-amedia-link.ts` |

