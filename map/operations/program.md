<!-- Generated file — do not edit; regenerated with the SDK. -->

# Program — operations

Accessor: `client.program` · Source: `src/resources/program.ts` · 1 operation · Request types: namespace `Program`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act-on`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getListOfPrograms

- **Signature**: `getListOfPrograms(request?: Program.GetListOfProgramsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /api/1/program`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Program.GetListOfProgramsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `type` | `query` | `string` | no |

