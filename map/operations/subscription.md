<!-- Generated file — do not edit; regenerated with the SDK. -->

# Subscription — operations

Accessor: `client.subscription` · Source: `src/resources/subscription.ts` · 4 operations · Request types: namespace `Subscription`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act-on`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getSubscriptionCategories

- **Signature**: `getSubscriptionCategories(options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `GET /api/1/subscription/category`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### getSubscriptionOptOutsByCategory

- **Signature**: `getSubscriptionOptOutsByCategory(request?: Subscription.GetSubscriptionOptOutsByCategoryRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /api/1/subscription/optout`
- **Auth**: `sec0`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Subscription.GetSubscriptionOptOutsByCategoryRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `category` | `query` | `string` | no |
| `count` | `query` | `string` | no |
| `offset` | `query` | `string` | no |

### setMultipleSubscriptionsByEmailAddress

- **Signature**: `setMultipleSubscriptionsByEmailAddress(request?: Subscription.SetMultipleSubscriptionsByEmailAddressRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `PUT /api/1/subscription/setcategories`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Subscription.SetMultipleSubscriptionsByEmailAddressRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Api1SubscriptionSetcategoriesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1SubscriptionSetcategoriesRequest` | `api1SubscriptionSetcategoriesRequestSchema` | `src/models/api1-subscription-setcategories-request.ts` |

### updateSubscriptionByEmail

- **Signature**: `updateSubscriptionByEmail(request?: Subscription.UpdateSubscriptionByEmailRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `PUT /api/1/subscription/optout`
- **Auth**: `sec0`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActOnError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Subscription.UpdateSubscriptionByEmailRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Api1SubscriptionOptoutRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Api1SubscriptionOptoutRequest` | `api1SubscriptionOptoutRequestSchema` | `src/models/api1-subscription-optout-request.ts` |

