<!-- Generated file — do not edit; regenerated with the SDK. -->

# Token — operations

Accessor: `client.token` · Source: `src/resources/token.ts` · 2 operations · Request and error types: namespace `Token`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act-on`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### grantTypePassword

- **Signature**: `grantTypePassword(request: Token.GrantTypePasswordRequest, options?: RequestOptions): ApiPromise<TokenGrantTypePasswordResponse, Token.GrantTypePasswordError>`
- **Wire**: `POST /token?grant_type=password`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TokenGrantTypePasswordResponse`
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Token.GrantTypePasswordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] `Record<string, unknown>` · `"error403"` [403] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Token.GrantTypePasswordRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `username` | `form` | — | `string` | yes |
| `password` | `form` | — | `string` | yes |
| `clientId` | `form` | `client_id` | `string` | yes |
| `clientSecret` | `form` | `client_secret` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TokenGrantTypePasswordResponse` | `tokenGrantTypePasswordResponseSchema` | `src/models/token-grant-type-password-response.ts` |

### grantTypePasswordScott

- **Signature**: `grantTypePasswordScott(options?: RequestOptions): ApiPromise<Record<string, unknown>, Token.GrantTypePasswordScottError>`
- **Wire**: `POST /token`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"`, an instance of `Token.GrantTypePasswordScottError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

