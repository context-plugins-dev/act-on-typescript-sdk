<!-- Generated file — do not edit; regenerated with the SDK. -->

# User — operations

Accessor: `client.user` · Source: `src/resources/user.ts` · 3 operations · Request types: namespace `User`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act-on`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createNewAccountUser

- **Signature**: `createNewAccountUser(request?: User.CreateNewAccountUserRequest, options?: RequestOptions): ApiPromise<Api1UserResponse[], ApiError>`
- **Wire**: `POST /api/1/user`
- **Auth**: `sec0`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Api1UserResponse[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `User.CreateNewAccountUserRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `rawBody` | `form` | `RAW_BODY` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1UserResponse` | `api1UserResponseSchema` | `src/models/api1-user-response.ts` |

### deleteAccountUser

- **Signature**: `deleteAccountUser(request: User.DeleteAccountUserRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `DELETE /api/1/user/{email}`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `User.DeleteAccountUserRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `email` | `path` | `string` | yes |

### deleteAccountUsers

- **Signature**: `deleteAccountUsers(request?: User.DeleteAccountUsersRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `POST /api/1/user/delete`
- **Auth**: `sec0`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `User.DeleteAccountUsersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `rawBody` | `form` | `RAW_BODY` | `string` | no |

