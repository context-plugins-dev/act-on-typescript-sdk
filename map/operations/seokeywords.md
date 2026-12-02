<!-- Generated file — do not edit; regenerated with the SDK. -->

# Seokeywords — operations

Accessor: `client.seokeywords` · Source: `src/resources/seokeywords.ts` · 1 operation · Request types: namespace `Seokeywords`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act-on`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getSeoKeywords

- **Signature**: `getSeoKeywords(request?: Seokeywords.GetSeoKeywordsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /api/1/seokeywords`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Seokeywords.GetSeoKeywordsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `url` | `query` | `string` | no |

