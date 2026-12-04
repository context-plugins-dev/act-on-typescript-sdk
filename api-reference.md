# Reference

> Source: [ActOnClient](src/client.ts)

## Account

> Source: [Account](src/resources/account.ts)

<details>
<summary><code>getDefinedEmailSenders(options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a list of all defined email senders for the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.account.getDefinedEmailSenders();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account.getDefinedEmailSenders().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.getDefinedEmailSenders()`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.account.getDefinedEmailSenders().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Campaigns

> Source: [Campaigns](src/resources/campaigns.ts)

<details>
<summary><code>getCampaign(request: Campaigns.GetCampaignRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use to retrieve a listing of emails by type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.campaigns.getCampaign({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.campaigns.getCampaign({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the Campaign |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.campaigns.getCampaign(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.campaigns.getCampaign(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCampaignsList(options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use to retrieve a listing of emails by type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.campaigns.getCampaignsList();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.campaigns.getCampaignsList().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.campaigns.getCampaignsList()`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.campaigns.getCampaignsList().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CustomDataDatasetApi

> Source: [CustomDataDatasetApi](src/resources/custom-data-dataset-api.ts)

<details>
<summary><code>createDataset(request: CustomDataDatasetApi.CreateDatasetRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDataDatasetApi.CreateDatasetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an empty dataset for a specific Custom Data schema

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataDatasetApi.createDataset({
    accountId: "some example string",
    objectId: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDataDatasetApi.CreateDatasetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataDatasetApi
  .createDataset({ accountId: "some example string", objectId: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>objectId</code> | <code>string</code> | The schema ID for this request |
| <code>body</code> | <code>[CreateDatasetRequestDto](src/models/create-dataset-request-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataDatasetApi.createDataset(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDataDatasetApi.CreateDatasetError](src/resources/custom-data-dataset-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataDatasetApi.createDataset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDataDatasetApi.CreateDatasetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDataset(request: CustomDataDatasetApi.DeleteDatasetRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDataDatasetApi.DeleteDatasetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Permanently removes a dataset and all its data

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataDatasetApi.deleteDataset({
    accountId: "some example string",
    objectId: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDataDatasetApi.DeleteDatasetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataDatasetApi
  .deleteDataset({
    accountId: "some example string",
    objectId: "some example string",
    identifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for the deletion request |
| <code>objectId</code> | <code>string</code> | The Custom Object Id for the deletion request |
| <code>identifier</code> | <code>string</code> | The custom object dataset Id or dataset name for the deletion request |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataDatasetApi.deleteDataset(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDataDatasetApi.DeleteDatasetError](src/resources/custom-data-dataset-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataDatasetApi.deleteDataset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDataDatasetApi.DeleteDatasetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteIds(request: CustomDataDatasetApi.DeleteIdsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDataDatasetApi.DeleteIdsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataDatasetApi.deleteIds({
    accountId: "some example string",
    objectId: "some example string",
    identifier: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDataDatasetApi.DeleteIdsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataDatasetApi
  .deleteIds({
    accountId: "some example string",
    objectId: "some example string",
    identifier: "some example string",
    body: {},
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for the deletion request |
| <code>objectId</code> | <code>string</code> | The custom object schema Id for the deletion request |
| <code>identifier</code> | <code>string</code> | The custom object dataset Id or name for the deletion request |
| <code>body</code> | <code>[DeleteRecordsRequestDto](src/models/delete-records-request-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataDatasetApi.deleteIds(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDataDatasetApi.DeleteIdsError](src/resources/custom-data-dataset-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataDatasetApi.deleteIds(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDataDatasetApi.DeleteIdsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDataset(request: CustomDataDatasetApi.DescribeDatasetRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDataDatasetApi.DescribeDatasetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns detailed information about a dataset

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataDatasetApi.describeDataset({
    accountId: "some example string",
    objectId: "some example string",
    identifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDataDatasetApi.DescribeDatasetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataDatasetApi
  .describeDataset({
    accountId: "some example string",
    objectId: "some example string",
    identifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id |
| <code>objectId</code> | <code>string</code> | The Custom Object Id |
| <code>identifier</code> | <code>string</code> | The dataset ID or name |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataDatasetApi.describeDataset(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDataDatasetApi.DescribeDatasetError](src/resources/custom-data-dataset-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataDatasetApi.describeDataset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDataDatasetApi.DescribeDatasetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getJobReport(request: CustomDataDatasetApi.GetJobReportRequest, options?: RequestOptions): ApiPromise&lt;undefined, CustomDataDatasetApi.GetJobReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a report for a completed job

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.customDataDatasetApi.getJobReport({
    accountId: "some example string",
    jobId: "some example string",
  });
} catch (err) {
  // TODO: Handle 'err' of type CustomDataDatasetApi.GetJobReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataDatasetApi
  .getJobReport({ accountId: "some example string", jobId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>jobId</code> | <code>string</code> | The custom object job Id for this request |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataDatasetApi.getJobReport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CustomDataDatasetApi.GetJobReportError](src/resources/custom-data-dataset-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataDatasetApi.getJobReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CustomDataDatasetApi.GetJobReportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getJobStatus(request: CustomDataDatasetApi.GetJobStatusRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDataDatasetApi.GetJobStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

If complete and not successful, also retrieves the report download endpoint

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataDatasetApi.getJobStatus({
    accountId: "some example string",
    jobId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDataDatasetApi.GetJobStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataDatasetApi
  .getJobStatus({ accountId: "some example string", jobId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>jobId</code> | <code>string</code> | The custom object job Id for this request |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataDatasetApi.getJobStatus(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDataDatasetApi.GetJobStatusError](src/resources/custom-data-dataset-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataDatasetApi.getJobStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDataDatasetApi.GetJobStatusError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>ingestFile(request: CustomDataDatasetApi.IngestFileRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDataDatasetApi.IngestFileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Uploads and processes a data file for the specified dataset

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataDatasetApi.ingestFile({
    accountId: "some example string",
    objectId: "some example string",
    identifier: "some example string",
    file: new Uint8Array(),
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDataDatasetApi.IngestFileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataDatasetApi
  .ingestFile({
    accountId: "some example string",
    objectId: "some example string",
    identifier: "some example string",
    file: new Uint8Array(),
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>objectId</code> | <code>string</code> | The Custom ObjectId for this request |
| <code>identifier</code> | <code>string</code> | The dataset ID or name |
| <code>ingestMode?</code> | <code>[IngestMode](src/models/ingest-mode.ts)</code> | The ingest mode (UPSERT, REPLACE, or DELETE)<br>**Default**: "UPSERT" |
| <code>createNewDataset?</code> | <code>boolean</code> | Whether to create a new dataset<br>**Default**: false |
| <code>abortOnInvalidRow?</code> | <code>boolean</code> | Whether to abort on invalid row<br>**Default**: false |
| <code>description?</code> | <code>string</code> | Dataset description |
| <code>fileType?</code> | <code>string</code> | File type (csv or json)<br>**Default**: "csv" |
| <code>file</code> | <code>FileInput</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataDatasetApi.ingestFile(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDataDatasetApi.IngestFileError](src/resources/custom-data-dataset-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataDatasetApi.ingestFile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDataDatasetApi.IngestFileError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>ingestJsonStream(request: CustomDataDatasetApi.IngestJsonStreamRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDataDatasetApi.IngestJsonStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Processes a JSON data stream for the specified dataset

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataDatasetApi.ingestJsonStream({
    accountId: "some example string",
    objectId: "some example string",
    identifier: "some example string",
    ingestMode: "some example string",
    abortOnInvalidRow: true,
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDataDatasetApi.IngestJsonStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataDatasetApi
  .ingestJsonStream({
    accountId: "some example string",
    objectId: "some example string",
    identifier: "some example string",
    ingestMode: "some example string",
    abortOnInvalidRow: true,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>objectId</code> | <code>string</code> | The Custom ObjectId for this request |
| <code>identifier</code> | <code>string</code> | The dataset ID or name |
| <code>ingestMode</code> | <code>string</code> | The ingest mode (upsert, replace, or delete) |
| <code>abortOnInvalidRow</code> | <code>boolean</code> | Whether to abort processing on invalid data |
| <code>description?</code> | <code>string</code> | Optional description for the dataset |
| <code>createNewDataset?</code> | <code>boolean</code> | Whether to create a new dataset<br>**Default**: false |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataDatasetApi.ingestJsonStream(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDataDatasetApi.IngestJsonStreamError](src/resources/custom-data-dataset-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataDatasetApi.ingestJsonStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDataDatasetApi.IngestJsonStreamError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAllDatasets(request: CustomDataDatasetApi.ListAllDatasetsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDataDatasetApi.ListAllDatasetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns all datasets available for the account

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataDatasetApi.listAllDatasets({ accountId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDataDatasetApi.ListAllDatasetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataDatasetApi
  .listAllDatasets({ accountId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataDatasetApi.listAllDatasets(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDataDatasetApi.ListAllDatasetsError](src/resources/custom-data-dataset-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataDatasetApi.listAllDatasets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDataDatasetApi.ListAllDatasetsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDatasetsBySchemaId(request: CustomDataDatasetApi.ListDatasetsBySchemaIdRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDataDatasetApi.ListDatasetsBySchemaIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns all datasets for a specific custom object schema

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataDatasetApi.listDatasetsBySchemaId({
    accountId: "some example string",
    objectId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDataDatasetApi.ListDatasetsBySchemaIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataDatasetApi
  .listDatasetsBySchemaId({ accountId: "some example string", objectId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id |
| <code>objectId</code> | <code>string</code> | The schema Id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataDatasetApi.listDatasetsBySchemaId(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDataDatasetApi.ListDatasetsBySchemaIdError](src/resources/custom-data-dataset-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataDatasetApi.listDatasetsBySchemaId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDataDatasetApi.ListDatasetsBySchemaIdError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDataset(request: CustomDataDatasetApi.UpdateDatasetRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDataDatasetApi.UpdateDatasetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies metadata for an existing dataset

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataDatasetApi.updateDataset({
    accountId: "some example string",
    objectId: "some example string",
    identifier: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDataDatasetApi.UpdateDatasetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataDatasetApi
  .updateDataset({
    accountId: "some example string",
    objectId: "some example string",
    identifier: "some example string",
    body: {},
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id |
| <code>objectId</code> | <code>string</code> | The Custom Object Id |
| <code>identifier</code> | <code>string</code> | The dataset ID or name |
| <code>body</code> | <code>[UpdateDatasetRequestDto](src/models/update-dataset-request-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataDatasetApi.updateDataset(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDataDatasetApi.UpdateDatasetError](src/resources/custom-data-dataset-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataDatasetApi.updateDataset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDataDatasetApi.UpdateDatasetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>validateFile(request: CustomDataDatasetApi.ValidateFileRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDataDatasetApi.ValidateFileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Checks if a file is valid for the specified schema

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataDatasetApi.validateFile({
    accountId: "some example string",
    objectId: "some example string",
    file: new Uint8Array(),
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDataDatasetApi.ValidateFileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataDatasetApi
  .validateFile({ accountId: "some example string", objectId: "some example string", file: new Uint8Array() })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>objectId</code> | <code>string</code> | The schema Id for this request |
| <code>file</code> | <code>FileInput</code> | The file to validate. |
| <code>fileType?</code> | <code>string</code> | The type of file being ingested. Either csv or json. Default is csv. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataDatasetApi.validateFile(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDataDatasetApi.ValidateFileError](src/resources/custom-data-dataset-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataDatasetApi.validateFile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDataDatasetApi.ValidateFileError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CustomDataQueryApi

> Source: [CustomDataQueryApi](src/resources/custom-data-query-api.ts)

<details>
<summary><code>cacheHydrationPreflight(request: CustomDataQueryApi.CacheHydrationPreflightRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDataQueryApi.CacheHydrationPreflightError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Performs cache hydration to optimize subsequent query performance

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataQueryApi.cacheHydrationPreflight({
    accountId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDataQueryApi.CacheHydrationPreflightError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataQueryApi
  .cacheHydrationPreflight({ accountId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataQueryApi.cacheHydrationPreflight(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDataQueryApi.CacheHydrationPreflightError](src/resources/custom-data-query-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataQueryApi.cacheHydrationPreflight(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDataQueryApi.CacheHydrationPreflightError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>internalQueryData(request: CustomDataQueryApi.InternalQueryDataRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDataQueryApi.InternalQueryDataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Performs an internal query on custom object data with a simple join with Account Object Context

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataQueryApi.internalQueryData({
    accountId: "some example string",
    objectId: "some example string",
    datasetId: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDataQueryApi.InternalQueryDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataQueryApi
  .internalQueryData({
    accountId: "some example string",
    objectId: "some example string",
    datasetId: "some example string",
    body: {},
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>objectId</code> | <code>string</code> | The Custom Object Schema Id for this request |
| <code>datasetId</code> | <code>string</code> | The Custom Object Dataset Id for this request |
| <code>body</code> | <code>[DataQueryRequestDto](src/models/data-query-request-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataQueryApi.internalQueryData(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDataQueryApi.InternalQueryDataError](src/resources/custom-data-query-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataQueryApi.internalQueryData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDataQueryApi.InternalQueryDataError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>queryData(request: CustomDataQueryApi.QueryDataRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDataQueryApi.QueryDataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Performs a query on Custom Data dataset with a simple join with Account Object Context

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataQueryApi.queryData({
    accountId: "some example string",
    objectId: "some example string",
    datasetId: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDataQueryApi.QueryDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataQueryApi
  .queryData({
    accountId: "some example string",
    objectId: "some example string",
    datasetId: "some example string",
    body: {},
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | Account ID |
| <code>objectId</code> | <code>string</code> | The Custom Data Schema Id for this request |
| <code>datasetId</code> | <code>string</code> | The Custom Data Dataset Id for this request |
| <code>body</code> | <code>[DataQueryRequestDto](src/models/data-query-request-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataQueryApi.queryData(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDataQueryApi.QueryDataError](src/resources/custom-data-query-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataQueryApi.queryData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDataQueryApi.QueryDataError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CustomDataSchemaApi

> Source: [CustomDataSchemaApi](src/resources/custom-data-schema-api.ts)

<details>
<summary><code>addFields(request: CustomDataSchemaApi.AddFieldsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDataSchemaApi.AddFieldsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataSchemaApi.addFields({
    accountId: "some example string",
    objectId: "some example string",
    body: [{}],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDataSchemaApi.AddFieldsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataSchemaApi
  .addFields({ accountId: "some example string", objectId: "some example string", body: [{}] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>objectId</code> | <code>string</code> | The Custom Data schema Id for this request |
| <code>body</code> | <code>[FieldDefinitionDto](src/models/field-definition-dto.ts)[]</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataSchemaApi.addFields(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDataSchemaApi.AddFieldsError](src/resources/custom-data-schema-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataSchemaApi.addFields(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDataSchemaApi.AddFieldsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSchema(request: CustomDataSchemaApi.CreateSchemaRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDataSchemaApi.CreateSchemaError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataSchemaApi.createSchema({
    accountId: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDataSchemaApi.CreateSchemaError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataSchemaApi
  .createSchema({ accountId: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>dryRun?</code> | <code>boolean</code> | When true, validates the request without creating the schema<br>**Default**: false |
| <code>body</code> | <code>[CreateSchemaRequestDto](src/models/create-schema-request-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataSchemaApi.createSchema(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDataSchemaApi.CreateSchemaError](src/resources/custom-data-schema-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataSchemaApi.createSchema(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDataSchemaApi.CreateSchemaError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAllSchemas(request: CustomDataSchemaApi.DeleteAllSchemasRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDataSchemaApi.DeleteAllSchemasError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataSchemaApi.deleteAllSchemas({ accountId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDataSchemaApi.DeleteAllSchemasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataSchemaApi
  .deleteAllSchemas({ accountId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>hard?</code> | <code>boolean</code> | Whether to perform a hard delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataSchemaApi.deleteAllSchemas(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDataSchemaApi.DeleteAllSchemasError](src/resources/custom-data-schema-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataSchemaApi.deleteAllSchemas(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDataSchemaApi.DeleteAllSchemasError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteFields(request: CustomDataSchemaApi.DeleteFieldsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDataSchemaApi.DeleteFieldsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataSchemaApi.deleteFields({
    accountId: "some example string",
    objectId: "some example string",
    body: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDataSchemaApi.DeleteFieldsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataSchemaApi
  .deleteFields({
    accountId: "some example string",
    objectId: "some example string",
    body: ["some example string"],
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>objectId</code> | <code>string</code> | The Custom Data schema Id for this request |
| <code>body</code> | <code>string[]</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataSchemaApi.deleteFields(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDataSchemaApi.DeleteFieldsError](src/resources/custom-data-schema-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataSchemaApi.deleteFields(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDataSchemaApi.DeleteFieldsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSchema(request: CustomDataSchemaApi.DeleteSchemaRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDataSchemaApi.DeleteSchemaError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataSchemaApi.deleteSchema({
    accountId: "some example string",
    objectId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDataSchemaApi.DeleteSchemaError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataSchemaApi
  .deleteSchema({ accountId: "some example string", objectId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>objectId</code> | <code>string</code> | The Custom Data schema Id to delete |
| <code>hard?</code> | <code>boolean</code> | Whether to perform a hard delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataSchemaApi.deleteSchema(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDataSchemaApi.DeleteSchemaError](src/resources/custom-data-schema-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataSchemaApi.deleteSchema(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDataSchemaApi.DeleteSchemaError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAllSchemas(request: CustomDataSchemaApi.GetAllSchemasRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDataSchemaApi.GetAllSchemasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get all Custom Data schemas

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataSchemaApi.getAllSchemas({ accountId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDataSchemaApi.GetAllSchemasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataSchemaApi
  .getAllSchemas({ accountId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataSchemaApi.getAllSchemas(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDataSchemaApi.GetAllSchemasError](src/resources/custom-data-schema-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataSchemaApi.getAllSchemas(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDataSchemaApi.GetAllSchemasError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSchema(request: CustomDataSchemaApi.GetSchemaRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDataSchemaApi.GetSchemaError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a Custom Data schema

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataSchemaApi.getSchema({
    accountId: "some example string",
    objectId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDataSchemaApi.GetSchemaError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataSchemaApi
  .getSchema({ accountId: "some example string", objectId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>objectId</code> | <code>string</code> | The Custom Data Schema Id for this request |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataSchemaApi.getSchema(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDataSchemaApi.GetSchemaError](src/resources/custom-data-schema-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataSchemaApi.getSchema(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDataSchemaApi.GetSchemaError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFields(request: CustomDataSchemaApi.UpdateFieldsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDataSchemaApi.UpdateFieldsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a Custom Data schema fields basic properties

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataSchemaApi.updateFields({
    accountId: "some example string",
    objectId: "some example string",
    body: [{}],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDataSchemaApi.UpdateFieldsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataSchemaApi
  .updateFields({ accountId: "some example string", objectId: "some example string", body: [{}] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>objectId</code> | <code>string</code> | The Custom Data schema Id for this request |
| <code>body</code> | <code>[FieldDefinitionDto](src/models/field-definition-dto.ts)[]</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataSchemaApi.updateFields(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDataSchemaApi.UpdateFieldsError](src/resources/custom-data-schema-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataSchemaApi.updateFields(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDataSchemaApi.UpdateFieldsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSchema(request: CustomDataSchemaApi.UpdateSchemaRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDataSchemaApi.UpdateSchemaError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDataSchemaApi.updateSchema({
    accountId: "some example string",
    objectId: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDataSchemaApi.UpdateSchemaError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDataSchemaApi
  .updateSchema({ accountId: "some example string", objectId: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>objectId</code> | <code>string</code> | The Custom Data schema Id for this request |
| <code>body</code> | <code>[CreateSchemaRequestDto](src/models/create-schema-request-dto.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDataSchemaApi.updateSchema(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDataSchemaApi.UpdateSchemaError](src/resources/custom-data-schema-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDataSchemaApi.updateSchema(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDataSchemaApi.UpdateSchemaError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CustomEvents

> Source: [CustomEvents](src/resources/custom-events.ts)

<details>
<summary><code>getUploadCustomEventStatus(request: CustomEvents.GetUploadCustomEventStatusRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the status of a custom event upload a simple HTTP GET to the Fact & Reporting API

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customEvents.getUploadCustomEventStatus({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customEvents
  .getUploadCustomEventStatus({ id: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The jobId returned from the "Upload Custom Event" request. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customEvents.getUploadCustomEventStatus(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.customEvents.getUploadCustomEventStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>uploadCustomEvents(request?: CustomEvents.UploadCustomEventsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Upload a set of custom events with a simple HTTP POST to the Fact API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customEvents.uploadCustomEvents();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customEvents.uploadCustomEvents().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Api1CustomeventsRequest](src/models/api1-customevents-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customEvents.uploadCustomEvents(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.customEvents.uploadCustomEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Ete

> Source: [Ete](src/resources/ete.ts)

<details>
<summary><code>eteRequest(request: Ete.EteRequestRequest, options?: RequestOptions): ApiPromise&lt;EteV1EmailResponse, Ete.EteRequestError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ete.eteRequest({
    accountid: "some example string",
    templateid: "some example string",
  });
  // TODO: Handle 'response' of type EteV1EmailResponse
} catch (err) {
  // TODO: Handle 'err' of type Ete.EteRequestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ete
  .eteRequest({ accountid: "some example string", templateid: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EteV1EmailResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountid</code> | <code>string</code> | - |
| <code>templateid</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ete.eteRequest(request)`

- **OnSuccess**: <code>[EteV1EmailResponse](src/models/ete-v1-email-response.ts)</code>
- **OnError**: throws <code>[Ete.EteRequestError](src/resources/ete.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ete.eteRequest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EteV1EmailResponse, Ete.EteRequestError&gt;</code>, with `result.value` of type <code>[EteV1EmailResponse](src/models/ete-v1-email-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Footer

> Source: [Footer](src/resources/footer.ts)

<details>
<summary><code>addANewFooter(request?: Footer.AddANewFooterRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add a new footer to your account. To view default formatting for footers, use the Get footer list API. The default footer (id 0) contains standard elements that you might want to re-use while creating a new footer.
When you add a new footer, Act-On automatically assigns an id. You can, however, assign a meaningful footer title of your choosing.

NOTE: the request must be URL form encoded.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.footer.addANewFooter();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.footer.addANewFooter().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Api1FooterRequestAddANewFooter](src/models/api1-footer-request-add-anew-footer.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.footer.addANewFooter(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.footer.addANewFooter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAFooter(request: Footer.DeleteAFooterRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an existing footer from the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.footer.deleteAFooter({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.footer.deleteAFooter({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the footer to be deleted |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.footer.deleteAFooter(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.footer.deleteAFooter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAFooter(request: Footer.GetAFooterRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the specified footer by ID. Act-On assigns integer IDs to footers in numerical order when added, starting with the default footer with ID of 0 at account initiation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.footer.getAFooter({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.footer.getAFooter({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the footer |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.footer.getAFooter(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.footer.getAFooter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFooterList(options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a list of footers in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.footer.getFooterList();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.footer.getFooterList().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.footer.getFooterList()`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.footer.getFooterList().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAFooter(request: Footer.UpdateAFooterRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing footer in the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.footer.updateAFooter({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.footer.updateAFooter({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the footer |
| <code>body?</code> | <code>[Api1FooterRequest](src/models/api1-footer-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.footer.updateAFooter(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.footer.updateAFooter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Form

> Source: [Form](src/resources/form.ts)

<details>
<summary><code>getClassicFormUrls(request: Form.GetClassicFormUrlsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the promotional URLs associated with the specified form, by form ID. To get a listing of forms in an account with their associated IDs, use the Get Forms List API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.form.getClassicFormUrls({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.form.getClassicFormUrls({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the classic form |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.form.getClassicFormUrls(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.form.getClassicFormUrls(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFormList(options?: RequestOptions): ApiPromise&lt;Api1FormResponse[], ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a list of the forms in your Forms repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.form.getFormList();
  // TODO: Handle 'response' of type Api1FormResponse[]
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.form.getFormList().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1FormResponse[]
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.form.getFormList()`

- **OnSuccess**: <code>[Api1FormResponse](src/models/api1-form-response.ts)[]</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.form.getFormList().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1FormResponse[], ApiError&gt;</code>, with `result.value` of type <code>[Api1FormResponse](src/models/api1-form-response.ts)[]</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFormReport(request: Form.GetFormReportRequest, options?: RequestOptions): ApiPromise&lt;Api1FormReportResponse, Form.GetFormReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a report on a form by ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.form.getFormReport({ id: "some example string" });
  // TODO: Handle 'response' of type Api1FormReportResponse
} catch (err) {
  // TODO: Handle 'err' of type Form.GetFormReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.form.getFormReport({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1FormReportResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the form |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.form.getFormReport(request)`

- **OnSuccess**: <code>[Api1FormReportResponse](src/models/api1-form-report-response.ts)</code>
- **OnError**: throws <code>[Form.GetFormReportError](src/resources/form.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.form.getFormReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1FormReportResponse, Form.GetFormReportError&gt;</code>, with `result.value` of type <code>[Api1FormReportResponse](src/models/api1-form-report-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Header

> Source: [Header](src/resources/header.ts)

<details>
<summary><code>addAHeader(request?: Header.AddAHeaderRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add a new header to your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.header.addAHeader();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.header.addAHeader().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Api1HeaderRequestAddAHeader](src/models/api1-header-request-add-aheader.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.header.addAHeader(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.header.addAHeader(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAHeader(request: Header.DeleteAHeaderRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete the specified header from your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.header.deleteAHeader({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.header.deleteAHeader({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the header |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.header.deleteAHeader(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.header.deleteAHeader(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAHeader(request: Header.GetAHeaderRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the specified header from your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.header.getAHeader({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.header.getAHeader({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the header |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.header.getAHeader(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.header.getAHeader(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHeaderList(options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a list of headers in the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.header.getHeaderList();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.header.getHeaderList().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.header.getHeaderList()`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.header.getHeaderList().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAHeader(request: Header.UpdateAHeaderRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update the specified header.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.header.updateAHeader({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.header.updateAHeader({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the header |
| <code>body?</code> | <code>[Api1HeaderRequest](src/models/api1-header-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.header.updateAHeader(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.header.updateAHeader(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Image

> Source: [Image](src/resources/image.ts)

<details>
<summary><code>addAnImage(request?: Image.AddAnImageRequest, options?: RequestOptions): ApiPromise&lt;unknown, Image.AddAnImageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add a new image to your account.
NOTE: This is a "multipart/form-data" post.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.image.addAnImage();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Image.AddAnImageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.image.addAnImage().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Api1ImageRequest](src/models/api1-image-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.image.addAnImage(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Image.AddAnImageError](src/resources/image.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.image.addAnImage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Image.AddAnImageError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAnImage(request: Image.DeleteAnImageRequest, options?: RequestOptions): ApiPromise&lt;Api1ImageResponseDeleteAnImage, Image.DeleteAnImageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an image (by id) from your account. To obtain a list of all images in the account the associated ids, use Get image list

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.image.deleteAnImage({ id: "some example string" });
  // TODO: Handle 'response' of type Api1ImageResponseDeleteAnImage
} catch (err) {
  // TODO: Handle 'err' of type Image.DeleteAnImageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.image.deleteAnImage({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1ImageResponseDeleteAnImage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the image |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.image.deleteAnImage(request)`

- **OnSuccess**: <code>[Api1ImageResponseDeleteAnImage](src/models/api1-image-response-delete-an-image.ts)</code>
- **OnError**: throws <code>[Image.DeleteAnImageError](src/resources/image.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.image.deleteAnImage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1ImageResponseDeleteAnImage, Image.DeleteAnImageError&gt;</code>, with `result.value` of type <code>[Api1ImageResponseDeleteAnImage](src/models/api1-image-response-delete-an-image.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAnImage(request: Image.GetAnImageRequest, options?: RequestOptions): ApiPromise&lt;Api1ImageResponseGetAnImage, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the image, specified by Act-On id, from the account. To obtain a list of all images in the account the associated ids, use Get image list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.image.getAnImage({ id: "some example string" });
  // TODO: Handle 'response' of type Api1ImageResponseGetAnImage
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.image.getAnImage({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1ImageResponseGetAnImage
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the image |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.image.getAnImage(request)`

- **OnSuccess**: <code>[Api1ImageResponseGetAnImage](src/models/api1-image-response-get-an-image.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.image.getAnImage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1ImageResponseGetAnImage, ApiError&gt;</code>, with `result.value` of type <code>[Api1ImageResponseGetAnImage](src/models/api1-image-response-get-an-image.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getImageList(options?: RequestOptions): ApiPromise&lt;Api1ImageResponse[], ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a list of the images in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.image.getImageList();
  // TODO: Handle 'response' of type Api1ImageResponse[]
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.image.getImageList().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1ImageResponse[]
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.image.getImageList()`

- **OnSuccess**: <code>[Api1ImageResponse](src/models/api1-image-response.ts)[]</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.image.getImageList().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1ImageResponse[], ApiError&gt;</code>, with `result.value` of type <code>[Api1ImageResponse](src/models/api1-image-response.ts)[]</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAnImage(request: Image.UpdateAnImageRequest, options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Replace an existing image in the image repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.image.updateAnImage({ id: "some example string" });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.image.updateAnImage({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the image |
| <code>body?</code> | <code>[Api1ImageRequestUpdateAnImage](src/models/api1-image-request-update-an-image.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.image.updateAnImage(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.image.updateAnImage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## List

> Source: [List](src/resources/list.ts)

<details>
<summary><code>addAContact(request: List.AddAContactRequest, options?: RequestOptions): ApiPromise&lt;Api1ListRecordResponseAddAContact, List.AddAContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add a contact record to the specified list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.list.addAContact({ listid: "some example string" });
  // TODO: Handle 'response' of type Api1ListRecordResponseAddAContact
} catch (err) {
  // TODO: Handle 'err' of type List.AddAContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.list.addAContact({ listid: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1ListRecordResponseAddAContact
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>listid</code> | <code>string</code> | Specify the list id |
| <code>rawBody?</code> | <code>string</code> | Use Example Value <p>"{\n    \"EMAIL\": \"name@domain.com\",\n    \"FIRSTNAME\": \"John\",\n    \"LASTNAME\": \"Smith\"\n}"</p> |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.list.addAContact(request)`

- **OnSuccess**: <code>[Api1ListRecordResponseAddAContact](src/models/api1-list-record-response-add-acontact.ts)</code>
- **OnError**: throws <code>[List.AddAContactError](src/resources/list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.list.addAContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1ListRecordResponseAddAContact, List.AddAContactError&gt;</code>, with `result.value` of type <code>[Api1ListRecordResponseAddAContact](src/models/api1-list-record-response-add-acontact.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createANewList(request?: List.CreateANewListRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new list in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.list.createANewList();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.list.createANewList().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Api1ListRequest](src/models/api1-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.list.createANewList(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.list.createANewList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAContact(request: List.DeleteAContactRequest, options?: RequestOptions): ApiPromise&lt;Api1ListRecordResponse, List.DeleteAContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Remove the specified contact record from the specified list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.list.deleteAContact({
    listid: "some example string",
    recordid: "some example string",
  });
  // TODO: Handle 'response' of type Api1ListRecordResponse
} catch (err) {
  // TODO: Handle 'err' of type List.DeleteAContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.list
  .deleteAContact({ listid: "some example string", recordid: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1ListRecordResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>listid</code> | <code>string</code> | Specify the list id |
| <code>recordid</code> | <code>string</code> | Specify the id of the record ("{listid}:{recordid}") |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.list.deleteAContact(request)`

- **OnSuccess**: <code>[Api1ListRecordResponse](src/models/api1-list-record-response.ts)</code>
- **OnError**: throws <code>[List.DeleteAContactError](src/resources/list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.list.deleteAContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1ListRecordResponse, List.DeleteAContactError&gt;</code>, with `result.value` of type <code>[Api1ListRecordResponse](src/models/api1-list-record-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAList(request: List.DeleteAListRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete the specified list from your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.list.deleteAList({ listid: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.list.deleteAList({ listid: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>listid</code> | <code>string</code> | Specify the list ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.list.deleteAList(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.list.deleteAList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRecordsFromAList(request: List.DeleteRecordsFromAListRequest, options?: RequestOptions): ApiPromise&lt;Api1ListRecordResponseDeleteRecordsFromAList, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete multiple records from the specified list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.list.deleteRecordsFromAList({ listid: "some example string" });
  // TODO: Handle 'response' of type Api1ListRecordResponseDeleteRecordsFromAList
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.list.deleteRecordsFromAList({ listid: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1ListRecordResponseDeleteRecordsFromAList
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>listid</code> | <code>string</code> | Specift the list ID |
| <code>contactids?</code> | <code>string</code> | Up to 100 record ids in the format of l-0001:1,l-0001:2,l-0001:a |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.list.deleteRecordsFromAList(request)`

- **OnSuccess**: <code>[Api1ListRecordResponseDeleteRecordsFromAList](src/models/api1-list-record-response-delete-records-from-alist.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.list.deleteRecordsFromAList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1ListRecordResponseDeleteRecordsFromAList, ApiError&gt;</code>, with `result.value` of type <code>[Api1ListRecordResponseDeleteRecordsFromAList](src/models/api1-list-record-response-delete-records-from-alist.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>downloadList(request: List.DownloadListRequest, options?: RequestOptions): ApiPromise&lt;Api1ListResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get listing of lists

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.list.downloadList({ listid: "some example string" });
  // TODO: Handle 'response' of type Api1ListResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.list.downloadList({ listid: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1ListResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>listid</code> | <code>string</code> | Specify the list id |
| <code>count?</code> | <code>number</code> | Specify the number of elements to fetch. (Maximum=1000) |
| <code>offset?</code> | <code>number</code> | Specify the element offset to begin the fetch.<br>**Default**: 0 |
| <code>modbefore?</code> | <code>string</code> | Filter records modified before the specified date. Unix timestamps |
| <code>modafter?</code> | <code>string</code> | Filter records modified after the specified date. Unix timestamps |
| <code>createdbefore?</code> | <code>string</code> | Filter records created before the specified date. Unix timestamps |
| <code>createdafter?</code> | <code>string</code> | Filter records created after the specified date. Unix timestamps |
| <code>fields?</code> | <code>string</code> | Using a semicolon as the delimiter specify the fields (URLEncoded Required) you would like returned. <p>The query parameter "datequalifiers" cannot be used in conjunction with this option.</p> |
| <code>datequalifiers?</code> | <code>string</code> | A "true" values return the dates created and modified. These columns will be headed with the names "created_date" and "modified_date". <p>The query parameter "fields" cannot be used in conjunction with this option.</p> |
| <code>responseformat?</code> | <code>string</code> | Specify the desired response format. <p>("JSON", "CSV")</p> |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.list.downloadList(request)`

- **OnSuccess**: <code>[Api1ListResponse](src/models/api1-list-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.list.downloadList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1ListResponse, ApiError&gt;</code>, with `result.value` of type <code>[Api1ListResponse](src/models/api1-list-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContactFromListBasedOnCookieIdOrEMail(request: List.GetContactFromListBasedOnCookieIdOrEMailRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, List.GetContactFromListBasedOnCookieIdOrEMailError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a contact record from a list based on a cookie ID and/or email address.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.list.getContactFromListBasedOnCookieIdOrEMail({
    listid: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type List.GetContactFromListBasedOnCookieIdOrEMailError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.list
  .getContactFromListBasedOnCookieIdOrEMail({ listid: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>listid</code> | <code>string</code> | Specify the List ID that contains the record |
| <code>email?</code> | <code>string</code> | Specify the email address of the record |
| <code>cookieid?</code> | <code>string</code> | Specify the Cookie id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.list.getContactFromListBasedOnCookieIdOrEMail(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[List.GetContactFromListBasedOnCookieIdOrEMailError](src/resources/list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.list.getContactFromListBasedOnCookieIdOrEMail(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, List.GetContactFromListBasedOnCookieIdOrEMailError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContactHistoryAndScore(request: List.GetContactHistoryAndScoreRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Download a contact record from your account.
For information about how to get a contact record when you do not know the record's recID and only have their email address, please review question #8 on our API FAQ

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.list.getContactHistoryAndScore({
    listid: "some example string",
    recordid: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.list
  .getContactHistoryAndScore({ listid: "some example string", recordid: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>listid</code> | <code>string</code> | Specify the list id |
| <code>recordid</code> | <code>string</code> | Specify the record id. ("{listid}:{recordid}") |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.list.getContactHistoryAndScore(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.list.getContactHistoryAndScore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContactRecord(request: List.GetContactRecordRequest, options?: RequestOptions): ApiPromise&lt;string[], List.GetContactRecordError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Download a contact record from your account.
For information about how to get a contact record when you do not know the record's recID and only have their email address, please review question #8 on our API FAQ

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.list.getContactRecord({
    listid: "some example string",
    recordid: "some example string",
  });
  // TODO: Handle 'response' of type string[]
} catch (err) {
  // TODO: Handle 'err' of type List.GetContactRecordError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.list
  .getContactRecord({ listid: "some example string", recordid: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>listid</code> | <code>string</code> | Specify the list id |
| <code>recordid</code> | <code>string</code> | Specify the record id ("{listid}:{recordid}") |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.list.getContactRecord(request)`

- **OnSuccess**: <code>string[]</code>
- **OnError**: throws <code>[List.GetContactRecordError](src/resources/list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.list.getContactRecord(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string[], List.GetContactRecordError&gt;</code>, with `result.value` of type <code>string[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContactRecordIdBasedOnCookieValue(request?: List.GetContactRecordIdBasedOnCookieValueRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a contact record ID from your account based on a cookie ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.list.getContactRecordIdBasedOnCookieValue();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.list.getContactRecordIdBasedOnCookieValue().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>cookie?</code> | <code>string</code> | Specify the cookie id |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.list.getContactRecordIdBasedOnCookieValue(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.list.getContactRecordIdBasedOnCookieValue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHardBounceList(request?: List.GetHardBounceListRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a list of hard bounces associated with the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.list.getHardBounceList();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.list.getHardBounceList().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>count?</code> | <code>string</code> | Specify the number of elements to fetch. (Maximum=1000) |
| <code>offset?</code> | <code>string</code> | Specify the element offset to begin the fetch.<br>**Default**: "0" |
| <code>createdbefore?</code> | <code>string</code> | Filter records created before the specified date. |
| <code>createdafter?</code> | <code>string</code> | Filter records created after the specified date. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.list.getHardBounceList(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.list.getHardBounceList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getListOfActOnAssets(request?: List.GetListOfActOnAssetsRequest, options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get listing of lists

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.list.getListOfActOnAssets();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.list.getListOfActOnAssets().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>listingtype?</code> | <code>string</code> | Specify the type of assets to pull using one of the following values: "contact_list", "header", "footer", "sender", "media", "pages", "custom_events", "template_message", "draft_message", "landing_page", "sent_message", "triggered_message", "test_message", "failed_message", "scheduled_message" |
| <code>count?</code> | <code>number</code> | Specify the number of elements to fetch. (Maximum=1000) |
| <code>offset?</code> | <code>number</code> | Specify the element offset to begin the fetch<br>**Default**: 0 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.list.getListOfActOnAssets(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.list.getListOfActOnAssets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getListUploadStatus(request: List.GetListUploadStatusRequest, options?: RequestOptions): ApiPromise&lt;Api1ListStatusResponse, List.GetListUploadStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Check on the status of a list upload.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.list.getListUploadStatus({ jobid: "some example string" });
  // TODO: Handle 'response' of type Api1ListStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type List.GetListUploadStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.list.getListUploadStatus({ jobid: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1ListStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobid</code> | <code>string</code> | Specify the "jobId" of the list being uploaded. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.list.getListUploadStatus(request)`

- **OnSuccess**: <code>[Api1ListStatusResponse](src/models/unions/api1-list-status-response.ts)</code>
- **OnError**: throws <code>[List.GetListUploadStatusError](src/resources/list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.list.getListUploadStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1ListStatusResponse, List.GetListUploadStatusError&gt;</code>, with `result.value` of type <code>[Api1ListStatusResponse](src/models/unions/api1-list-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOptOutList(request?: List.GetOptOutListRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a list of spam complaints from your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.list.getOptOutList();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.list.getOptOutList().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>count?</code> | <code>number</code> | Specify the number of elements to fetch. (Maximum=1000) |
| <code>offset?</code> | <code>number</code> | Specify the element offset to begin the fetch.<br>**Default**: 0 |
| <code>createdbefore?</code> | <code>string</code> | Filter records created before the specified date. UNIX timestamp |
| <code>createdafter?</code> | <code>string</code> | Filter records created after the specified date. UNIX timestamp |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.list.getOptOutList(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.list.getOptOutList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRejectedRecordsFromAnUpload(request?: List.GetRejectedRecordsFromAnUploadRequest, options?: RequestOptions): ApiPromise&lt;undefined, List.GetRejectedRecordsFromAnUploadError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Download CSV file containing rejected upload records.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.list.getRejectedRecordsFromAnUpload();
} catch (err) {
  // TODO: Handle 'err' of type List.GetRejectedRecordsFromAnUploadError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.list.getRejectedRecordsFromAnUpload().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>filename?</code> | <code>string</code> | Use the name of the file in the response of the endpoint "Get List Upload Status" if there were records to failed. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.list.getRejectedRecordsFromAnUpload(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[List.GetRejectedRecordsFromAnUploadError](src/resources/list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.list.getRejectedRecordsFromAnUpload(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, List.GetRejectedRecordsFromAnUploadError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSpamComplaintList(request?: List.GetSpamComplaintListRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a list of spam complaints from your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.list.getSpamComplaintList();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.list.getSpamComplaintList().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>count?</code> | <code>number</code> | Specify the number of elements to fetch. (Maximum=1000) |
| <code>offset?</code> | <code>number</code> | Specify the element offset to begin the fetch.<br>**Default**: 0 |
| <code>createdbefore?</code> | <code>string</code> | Filter records created before the specified date. UNIX timestamp |
| <code>createdafter?</code> | <code>string</code> | Filter records created after the specified date. UNIX timestamp |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.list.getSpamComplaintList(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.list.getSpamComplaintList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeOptOuts1(request?: List.RemoveOptOuts1Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.list.removeOptOuts1();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.list.removeOptOuts1().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Api1ListOptinRequest](src/models/api1-list-optin-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.list.removeOptOuts1(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.list.removeOptOuts1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAContactByRecordId(request: List.UpdateAContactByRecordIdRequest, options?: RequestOptions): ApiPromise&lt;Api1ListRecordResponse, List.UpdateAContactByRecordIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update the specified contact record in the specified list.
NOTE: This only updates the identified record in list that you specify.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.list.updateAContactByRecordId({
    listid: "some example string",
    recordid: "some example string",
  });
  // TODO: Handle 'response' of type Api1ListRecordResponse
} catch (err) {
  // TODO: Handle 'err' of type List.UpdateAContactByRecordIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.list
  .updateAContactByRecordId({ listid: "some example string", recordid: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1ListRecordResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>listid</code> | <code>string</code> | Specify the list id |
| <code>recordid</code> | <code>string</code> | Specify the record id ("{listid}:{recordid}") |
| <code>returncontact?</code> | <code>string</code> | Return the data of the updated contact in the response? <p>("Y"/"N")</p> |
| <code>rawBody?</code> | <code>string</code> | Use Example Value : <p>"{\"EMAIL\":\"name@domain.com\",\"FIRSTNAME\":\"Joe\",\"LASTNAME\":\"Joe\"}"</p> |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.list.updateAContactByRecordId(request)`

- **OnSuccess**: <code>[Api1ListRecordResponse](src/models/api1-list-record-response.ts)</code>
- **OnError**: throws <code>[List.UpdateAContactByRecordIdError](src/resources/list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.list.updateAContactByRecordId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1ListRecordResponse, List.UpdateAContactByRecordIdError&gt;</code>, with `result.value` of type <code>[Api1ListRecordResponse](src/models/api1-list-record-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateOptoutList(request?: List.UpdateOptoutListRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update or Merge to an existing optout list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.list.updateOptoutList();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.list.updateOptoutList().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Api1ListOptoutRequest](src/models/api1-list-optout-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.list.updateOptoutList(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.list.updateOptoutList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateOrMergeAList(request: List.UpdateOrMergeAListRequest, options?: RequestOptions): ApiPromise&lt;Api1ListResponseUpdateOrMergeAList, List.UpdateOrMergeAListError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update or Merge to an existing Act-On list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.list.updateOrMergeAList({ listid: "some example string" });
  // TODO: Handle 'response' of type Api1ListResponseUpdateOrMergeAList
} catch (err) {
  // TODO: Handle 'err' of type List.UpdateOrMergeAListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.list.updateOrMergeAList({ listid: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1ListResponseUpdateOrMergeAList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>listid</code> | <code>string</code> | - |
| <code>body?</code> | <code>[Api1ListRequestUpdateOrMergeAList](src/models/api1-list-request-update-or-merge-alist.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.list.updateOrMergeAList(request)`

- **OnSuccess**: <code>[Api1ListResponseUpdateOrMergeAList](src/models/api1-list-response-update-or-merge-alist.ts)</code>
- **OnError**: throws <code>[List.UpdateOrMergeAListError](src/resources/list.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.list.updateOrMergeAList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1ListResponseUpdateOrMergeAList, List.UpdateOrMergeAListError&gt;</code>, with `result.value` of type <code>[Api1ListResponseUpdateOrMergeAList](src/models/api1-list-response-update-or-merge-alist.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>upsertAContactRecordByEmail(request: List.UpsertAContactRecordByEmailRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing record or insert a new contact record using the email address that you specify using the following logic:
If the email address exists in the list, only the first record matching that email address is updated with the data you provide.

If the email address is not already in the list, a new record is added.

Please take note that this means that any duplicate records are NOT updated.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.list.upsertAContactRecordByEmail({ listid: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.list.upsertAContactRecordByEmail({ listid: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>listid</code> | <code>string</code> | Specify the list id |
| <code>email?</code> | <code>string</code> | Specify the email address |
| <code>rawBody?</code> | <code>string</code> | Use Example Value: <p>"{\"EMAIL\":\"name@domain.com\",\"FIRSTNAME\":\"John\",\"LASTNAME\":\"Joe\"}" </p> |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.list.upsertAContactRecordByEmail(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.list.upsertAContactRecordByEmail(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Logo

> Source: [Logo](src/resources/logo.ts)

<details>
<summary><code>addALogo(request?: Logo.AddALogoRequest, options?: RequestOptions): ApiPromise&lt;Api1LogoResponseWithStatus, Logo.AddALogoError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add a logo image file or URL to your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.logo.addALogo();
  // TODO: Handle 'response' of type Api1LogoResponseWithStatus
} catch (err) {
  // TODO: Handle 'err' of type Logo.AddALogoError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logo.addALogo().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1LogoResponseWithStatus
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Api1LogoRequest](src/models/api1-logo-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logo.addALogo(request)`

- **OnSuccess**: <code>[Api1LogoResponseWithStatus](src/models/api1-logo-response-with-status.ts)</code>
- **OnError**: throws <code>[Logo.AddALogoError](src/resources/logo.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logo.addALogo(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1LogoResponseWithStatus, Logo.AddALogoError&gt;</code>, with `result.value` of type <code>[Api1LogoResponseWithStatus](src/models/api1-logo-response-with-status.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteALogo(request: Logo.DeleteALogoRequest, options?: RequestOptions): ApiPromise&lt;Api1LogoResponseDeleteALogo, Logo.DeleteALogoError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete the specified logo from your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.logo.deleteALogo({ id: "some example string" });
  // TODO: Handle 'response' of type Api1LogoResponseDeleteALogo
} catch (err) {
  // TODO: Handle 'err' of type Logo.DeleteALogoError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logo.deleteALogo({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1LogoResponseDeleteALogo
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the logo |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logo.deleteALogo(request)`

- **OnSuccess**: <code>[Api1LogoResponseDeleteALogo](src/models/api1-logo-response-delete-alogo.ts)</code>
- **OnError**: throws <code>[Logo.DeleteALogoError](src/resources/logo.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logo.deleteALogo(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1LogoResponseDeleteALogo, Logo.DeleteALogoError&gt;</code>, with `result.value` of type <code>[Api1LogoResponseDeleteALogo](src/models/api1-logo-response-delete-alogo.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getALogo(request: Logo.GetALogoRequest, options?: RequestOptions): ApiPromise&lt;Api1LogoResponseGetALogo, Logo.GetALogoError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the specified logo from your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.logo.getALogo({ id: "some example string" });
  // TODO: Handle 'response' of type Api1LogoResponseGetALogo
} catch (err) {
  // TODO: Handle 'err' of type Logo.GetALogoError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logo.getALogo({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1LogoResponseGetALogo
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the logo |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logo.getALogo(request)`

- **OnSuccess**: <code>[Api1LogoResponseGetALogo](src/models/api1-logo-response-get-alogo.ts)</code>
- **OnError**: throws <code>[Logo.GetALogoError](src/resources/logo.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logo.getALogo(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1LogoResponseGetALogo, Logo.GetALogoError&gt;</code>, with `result.value` of type <code>[Api1LogoResponseGetALogo](src/models/api1-logo-response-get-alogo.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLogoList(options?: RequestOptions): ApiPromise&lt;Api1LogoResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a list of the logos in the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.logo.getLogoList();
  // TODO: Handle 'response' of type Api1LogoResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logo.getLogoList().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1LogoResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logo.getLogoList()`

- **OnSuccess**: <code>[Api1LogoResponse](src/models/api1-logo-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.logo.getLogoList().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1LogoResponse, ApiError&gt;</code>, with `result.value` of type <code>[Api1LogoResponse](src/models/api1-logo-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateALogo(request: Logo.UpdateALogoRequest, options?: RequestOptions): ApiPromise&lt;Api1LogoResponseWithStatus, Logo.UpdateALogoError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the information for an existing logo in your logo repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.logo.updateALogo({ id: "some example string" });
  // TODO: Handle 'response' of type Api1LogoResponseWithStatus
} catch (err) {
  // TODO: Handle 'err' of type Logo.UpdateALogoError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logo.updateALogo({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1LogoResponseWithStatus
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the logo |
| <code>body?</code> | <code>[Api1LogoRequestUpdateALogo](src/models/api1-logo-request-update-alogo.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logo.updateALogo(request)`

- **OnSuccess**: <code>[Api1LogoResponseWithStatus](src/models/api1-logo-response-with-status.ts)</code>
- **OnError**: throws <code>[Logo.UpdateALogoError](src/resources/logo.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logo.updateALogo(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1LogoResponseWithStatus, Logo.UpdateALogoError&gt;</code>, with `result.value` of type <code>[Api1LogoResponseWithStatus](src/models/api1-logo-response-with-status.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Media

> Source: [Media](src/resources/media.ts)

<details>
<summary><code>addAMediaFile(request?: Media.AddAMediaFileRequest, options?: RequestOptions): ApiPromise&lt;Api1MediaResponseWithStatus, Media.AddAMediaFileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add a media file to your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.media.addAMediaFile();
  // TODO: Handle 'response' of type Api1MediaResponseWithStatus
} catch (err) {
  // TODO: Handle 'err' of type Media.AddAMediaFileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.media.addAMediaFile().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1MediaResponseWithStatus
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Api1MediaRequestAddAMediaFile](src/models/api1-media-request-add-amedia-file.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.media.addAMediaFile(request)`

- **OnSuccess**: <code>[Api1MediaResponseWithStatus](src/models/api1-media-response-with-status.ts)</code>
- **OnError**: throws <code>[Media.AddAMediaFileError](src/resources/media.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.media.addAMediaFile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1MediaResponseWithStatus, Media.AddAMediaFileError&gt;</code>, with `result.value` of type <code>[Api1MediaResponseWithStatus](src/models/api1-media-response-with-status.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAMediaObject(request: Media.DeleteAMediaObjectRequest, options?: RequestOptions): ApiPromise&lt;Api1MediaResponseDeleteAMediaObject, Media.DeleteAMediaObjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a media file from your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.media.deleteAMediaObject({ id: "some example string" });
  // TODO: Handle 'response' of type Api1MediaResponseDeleteAMediaObject
} catch (err) {
  // TODO: Handle 'err' of type Media.DeleteAMediaObjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.media.deleteAMediaObject({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1MediaResponseDeleteAMediaObject
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The id of the media object you want to delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.media.deleteAMediaObject(request)`

- **OnSuccess**: <code>[Api1MediaResponseDeleteAMediaObject](src/models/api1-media-response-delete-amedia-object.ts)</code>
- **OnError**: throws <code>[Media.DeleteAMediaObjectError](src/resources/media.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.media.deleteAMediaObject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1MediaResponseDeleteAMediaObject, Media.DeleteAMediaObjectError&gt;</code>, with `result.value` of type <code>[Api1MediaResponseDeleteAMediaObject](src/models/api1-media-response-delete-amedia-object.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAMediaTimelineReport(request: Media.GetAMediaTimelineReportRequest, options?: RequestOptions): ApiPromise&lt;Api1MediaReportTimelineResponse[], Media.GetAMediaTimelineReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a timeline report for specified media.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.media.getAMediaTimelineReport({ id: "some example string" });
  // TODO: Handle 'response' of type Api1MediaReportTimelineResponse[]
} catch (err) {
  // TODO: Handle 'err' of type Media.GetAMediaTimelineReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.media.getAMediaTimelineReport({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1MediaReportTimelineResponse[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the media object |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.media.getAMediaTimelineReport(request)`

- **OnSuccess**: <code>[Api1MediaReportTimelineResponse](src/models/api1-media-report-timeline-response.ts)[]</code>
- **OnError**: throws <code>[Media.GetAMediaTimelineReportError](src/resources/media.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.media.getAMediaTimelineReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1MediaReportTimelineResponse[], Media.GetAMediaTimelineReportError&gt;</code>, with `result.value` of type <code>[Api1MediaReportTimelineResponse](src/models/api1-media-report-timeline-response.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAMediaViewReport(request: Media.GetAMediaViewReportRequest, options?: RequestOptions): ApiPromise&lt;Api1MediaReportViewsResponse[], Media.GetAMediaViewReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a media view report from your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.media.getAMediaViewReport({ id: "some example string" });
  // TODO: Handle 'response' of type Api1MediaReportViewsResponse[]
} catch (err) {
  // TODO: Handle 'err' of type Media.GetAMediaViewReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.media.getAMediaViewReport({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1MediaReportViewsResponse[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the media object |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.media.getAMediaViewReport(request)`

- **OnSuccess**: <code>[Api1MediaReportViewsResponse](src/models/api1-media-report-views-response.ts)[]</code>
- **OnError**: throws <code>[Media.GetAMediaViewReportError](src/resources/media.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.media.getAMediaViewReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1MediaReportViewsResponse[], Media.GetAMediaViewReportError&gt;</code>, with `result.value` of type <code>[Api1MediaReportViewsResponse](src/models/api1-media-report-views-response.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMediaFile(request: Media.GetMediaFileRequest, options?: RequestOptions): ApiPromise&lt;Api1MediaResponseGetMediaFile, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a path to the specified media file that was previously added to your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.media.getMediaFile({ id: "some example string" });
  // TODO: Handle 'response' of type Api1MediaResponseGetMediaFile
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.media.getMediaFile({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1MediaResponseGetMediaFile
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the media file |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.media.getMediaFile(request)`

- **OnSuccess**: <code>[Api1MediaResponseGetMediaFile](src/models/api1-media-response-get-media-file.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.media.getMediaFile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1MediaResponseGetMediaFile, ApiError&gt;</code>, with `result.value` of type <code>[Api1MediaResponseGetMediaFile](src/models/api1-media-response-get-media-file.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMediaList(options?: RequestOptions): ApiPromise&lt;Api1MediaResponse[], ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a listing of media objects stored in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.media.getMediaList();
  // TODO: Handle 'response' of type Api1MediaResponse[]
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.media.getMediaList().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1MediaResponse[]
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.media.getMediaList()`

- **OnSuccess**: <code>[Api1MediaResponse](src/models/api1-media-response.ts)[]</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.media.getMediaList().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1MediaResponse[], ApiError&gt;</code>, with `result.value` of type <code>[Api1MediaResponse](src/models/api1-media-response.ts)[]</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMediaMessageReport(request: Media.GetMediaMessageReportRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a media message report from your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.media.getMediaMessageReport({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.media.getMediaMessageReport({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the media object |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.media.getMediaMessageReport(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.media.getMediaMessageReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMediaReport(request: Media.GetMediaReportRequest, options?: RequestOptions): ApiPromise&lt;Api1MediaReportResponse, Media.GetMediaReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a report on the specified media from your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.media.getMediaReport({ id: "some example string" });
  // TODO: Handle 'response' of type Api1MediaReportResponse
} catch (err) {
  // TODO: Handle 'err' of type Media.GetMediaReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.media.getMediaReport({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1MediaReportResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the media object |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.media.getMediaReport(request)`

- **OnSuccess**: <code>[Api1MediaReportResponse](src/models/api1-media-report-response.ts)</code>
- **OnError**: throws <code>[Media.GetMediaReportError](src/resources/media.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.media.getMediaReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1MediaReportResponse, Media.GetMediaReportError&gt;</code>, with `result.value` of type <code>[Api1MediaReportResponse](src/models/api1-media-report-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateMediaFile(request: Media.UpdateMediaFileRequest, options?: RequestOptions): ApiPromise&lt;Api1MediaResponseWithStatus, Media.UpdateMediaFileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update/replace an existing media file in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.media.updateMediaFile({ id: "some example string" });
  // TODO: Handle 'response' of type Api1MediaResponseWithStatus
} catch (err) {
  // TODO: Handle 'err' of type Media.UpdateMediaFileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.media.updateMediaFile({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1MediaResponseWithStatus
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the media file |
| <code>body?</code> | <code>[Api1MediaRequest](src/models/api1-media-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.media.updateMediaFile(request)`

- **OnSuccess**: <code>[Api1MediaResponseWithStatus](src/models/api1-media-response-with-status.ts)</code>
- **OnError**: throws <code>[Media.UpdateMediaFileError](src/resources/media.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.media.updateMediaFile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1MediaResponseWithStatus, Media.UpdateMediaFileError&gt;</code>, with `result.value` of type <code>[Api1MediaResponseWithStatus](src/models/api1-media-response-with-status.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Medialink

> Source: [Medialink](src/resources/medialink.ts)

<details>
<summary><code>addAMediaLink(request?: Medialink.AddAMediaLinkRequest, options?: RequestOptions): ApiPromise&lt;unknown, Medialink.AddAMediaLinkError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add a new URL as a trackable link in your media library.
NOTE: This is a "x-www-form-urlencoded" post

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.medialink.addAMediaLink();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Medialink.AddAMediaLinkError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.medialink.addAMediaLink().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Api1MedialinkRequest](src/models/api1-medialink-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.medialink.addAMediaLink(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Medialink.AddAMediaLinkError](src/resources/medialink.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.medialink.addAMediaLink(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Medialink.AddAMediaLinkError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Message

> Source: [Message](src/resources/message.ts)

<details>
<summary><code>addNewTemplateOrDraftMessage(request?: Message.AddNewTemplateOrDraftMessageRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add a draft message or template message to your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.message.addNewTemplateOrDraftMessage();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.message.addNewTemplateOrDraftMessage().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Api1MessageRequest](src/models/api1-message-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.message.addNewTemplateOrDraftMessage(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.message.addNewTemplateOrDraftMessage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAMessage(request: Message.DeleteAMessageRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a specified message or template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.message.deleteAMessage({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.message.deleteAMessage({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the message |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.message.deleteAMessage(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.message.deleteAMessage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMessageHtmlContents(request: Message.GetMessageHtmlContentsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the HTML content of a Sent, Draft or Message Template

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.message.getMessageHtmlContents({
    id: "some example string",
    recid: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.message
  .getMessageHtmlContents({ id: "some example string", recid: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the message |
| <code>recid</code> | <code>string</code> | To see the personalization of a specific record specify a recipient ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.message.getMessageHtmlContents(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.message.getMessageHtmlContents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMessageList(request?: Message.GetMessageListRequest, options?: RequestOptions): ApiPromise&lt;Api1MessageResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use to retrieve a listing of emails by type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.message.getMessageList();
  // TODO: Handle 'response' of type Api1MessageResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.message.getMessageList().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1MessageResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>type?</code> | <code>string</code> | Specify the type of message to return. <p>("DRAFT", "TEMPLATE", "SENT", "TRIGGERED", "FAILED", "SCHEDULED")</p> |
| <code>count?</code> | <code>string</code> | Specify the number of elements to fetch. (Maximum=1000) |
| <code>offset?</code> | <code>string</code> | Specify the element offset to begin the fetch. (Default=0) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.message.getMessageList(request)`

- **OnSuccess**: <code>[Api1MessageResponse](src/models/api1-message-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.message.getMessageList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1MessageResponse, ApiError&gt;</code>, with `result.value` of type <code>[Api1MessageResponse](src/models/api1-message-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMessageReport(request: Message.GetMessageReportRequest, options?: RequestOptions): ApiPromise&lt;Api1MessageReportResponse, Message.GetMessageReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a report on the specified message.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.message.getMessageReport({ id: "some example string" });
  // TODO: Handle 'response' of type Api1MessageReportResponse
} catch (err) {
  // TODO: Handle 'err' of type Message.GetMessageReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.message.getMessageReport({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1MessageReportResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the message |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.message.getMessageReport(request)`

- **OnSuccess**: <code>[Api1MessageReportResponse](src/models/api1-message-report-response.ts)</code>
- **OnError**: throws <code>[Message.GetMessageReportError](src/resources/message.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.message.getMessageReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1MessageReportResponse, Message.GetMessageReportError&gt;</code>, with `result.value` of type <code>[Api1MessageReportResponse](src/models/api1-message-report-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMessageReportByTimePeriod(request?: Message.GetMessageReportByTimePeriodRequest, options?: RequestOptions): ApiPromise&lt;unknown, Message.GetMessageReportByTimePeriodError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fetch the message rollup report from your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.message.getMessageReportByTimePeriod();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Message.GetMessageReportByTimePeriodError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.message.getMessageReportByTimePeriod().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>period?</code> | <code>string</code> | Specify the time period for the report. (Format: YYMM, eg. "1401") |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.message.getMessageReportByTimePeriod(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Message.GetMessageReportByTimePeriodError](src/resources/message.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.message.getMessageReportByTimePeriod(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Message.GetMessageReportByTimePeriodError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMessageReportDrilldown(request: Message.GetMessageReportDrilldownRequest, options?: RequestOptions): ApiPromise&lt;Api1MessageReportResponseGetMessageReportDrilldown, Message.GetMessageReportDrilldownError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a drilldown report for a specific email message.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.message.getMessageReportDrilldown({
    id: "some example string",
    drilldown: "some example string",
  });
  // TODO: Handle 'response' of type Api1MessageReportResponseGetMessageReportDrilldown
} catch (err) {
  // TODO: Handle 'err' of type Message.GetMessageReportDrilldownError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.message
  .getMessageReportDrilldown({ id: "some example string", drilldown: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1MessageReportResponseGetMessageReportDrilldown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the message |
| <code>drilldown</code> | <code>string</code> | Specify the type to be returned. ("SENT", "SUPPRESSED", "OPENED", "CLICKED", "BOUNCED", "OPT_OUT", "SPAM") |
| <code>count?</code> | <code>string</code> | Specify the number of elements to fetch. (Maximum=1000) |
| <code>offset?</code> | <code>string</code> | Specify the element offset to begin the fetch. (Default=0) |
| <code>responseformat?</code> | <code>string</code> | Specify the desired response format. ("JSON", "CSV") |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.message.getMessageReportDrilldown(request)`

- **OnSuccess**: <code>[Api1MessageReportResponseGetMessageReportDrilldown](src/models/api1-message-report-response-get-message-report-drilldown.ts)</code>
- **OnError**: throws <code>[Message.GetMessageReportDrilldownError](src/resources/message.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.message.getMessageReportDrilldown(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1MessageReportResponseGetMessageReportDrilldown, Message.GetMessageReportDrilldownError&gt;</code>, with `result.value` of type <code>[Api1MessageReportResponseGetMessageReportDrilldown](src/models/api1-message-report-response-get-message-report-drilldown.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resendAMessage(request: Message.ResendAMessageRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update/resend the specified message.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.message.resendAMessage({ msgid: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.message.resendAMessage({ msgid: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>msgid</code> | <code>string</code> | Specify the ID of the previously sent message. |
| <code>body?</code> | <code>[Api1MessageSendRequestResendAMessage](src/models/api1-message-send-request-resend-amessage.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.message.resendAMessage(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.message.resendAMessage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>sendAMessage(request: Message.SendAMessageRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Message.SendAMessageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Send the specified message with a simple HTTP POST to the Email Campaign API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.message.sendAMessage({ msgid: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Message.SendAMessageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.message.sendAMessage({ msgid: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>msgid</code> | <code>string</code> | If custom set the value to "custom" otherwise specify the ID of the Draft, Template, or Previously Sent Message. |
| <code>body?</code> | <code>[Api1MessageSendRequest](src/models/api1-message-send-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.message.sendAMessage(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Message.SendAMessageError](src/resources/message.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.message.sendAMessage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Message.SendAMessageError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateTemplateOrDraftMessage(request: Message.UpdateTemplateOrDraftMessageRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing draft message or template in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.message.updateTemplateOrDraftMessage({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.message.updateTemplateOrDraftMessage({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the template or draft message |
| <code>body?</code> | <code>[Api1MessageRequestUpdateTemplateOrDraftMessage](src/models/api1-message-request-update-template-or-draft-message.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.message.updateTemplateOrDraftMessage(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.message.updateTemplateOrDraftMessage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Page

> Source: [Page](src/resources/page.ts)

<details>
<summary><code>deleteLandingPage(request: Page.DeleteLandingPageRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a page

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.page.deleteLandingPage({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.page.deleteLandingPage({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the landing page |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.page.deleteLandingPage(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.page.deleteLandingPage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLandingPage(request: Page.GetLandingPageRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.page.getLandingPage({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.page.getLandingPage({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the landing page |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.page.getLandingPage(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.page.getLandingPage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLandingPageList(options?: RequestOptions): ApiPromise&lt;Api1PageResponse[], ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a list of pages in the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.page.getLandingPageList();
  // TODO: Handle 'response' of type Api1PageResponse[]
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.page.getLandingPageList().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1PageResponse[]
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.page.getLandingPageList()`

- **OnSuccess**: <code>[Api1PageResponse](src/models/api1-page-response.ts)[]</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.page.getLandingPageList().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1PageResponse[], ApiError&gt;</code>, with `result.value` of type <code>[Api1PageResponse](src/models/api1-page-response.ts)[]</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLandingPageReport(request: Page.GetLandingPageReportRequest, options?: RequestOptions): ApiPromise&lt;Api1PageReportResponse, Page.GetLandingPageReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a list of the pages listed in the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.page.getLandingPageReport({ id: "some example string" });
  // TODO: Handle 'response' of type Api1PageReportResponse
} catch (err) {
  // TODO: Handle 'err' of type Page.GetLandingPageReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.page.getLandingPageReport({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1PageReportResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the landing page |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.page.getLandingPageReport(request)`

- **OnSuccess**: <code>[Api1PageReportResponse](src/models/api1-page-report-response.ts)</code>
- **OnError**: throws <code>[Page.GetLandingPageReportError](src/resources/page.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.page.getLandingPageReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1PageReportResponse, Page.GetLandingPageReportError&gt;</code>, with `result.value` of type <code>[Api1PageReportResponse](src/models/api1-page-report-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLandingPageUrls(request: Page.GetLandingPageUrlsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the URLs for the specified promotional page.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.page.getLandingPageUrls({ id: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.page.getLandingPageUrls({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Specify the ID of the landing page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.page.getLandingPageUrls(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.page.getLandingPageUrls(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Program

> Source: [Program](src/resources/program.ts)

<details>
<summary><code>getListOfPrograms(request?: Program.GetListOfProgramsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a list of all programs of a specified type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.program.getListOfPrograms();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.program.getListOfPrograms().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>type?</code> | <code>string</code> | Specify the type of program you would like returned. ("TRACK" for automated programs, "EVENT" for webinars, "LIST_MAINT" for list maintenance) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.program.getListOfPrograms(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.program.getListOfPrograms(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Seokeywords

> Source: [Seokeywords](src/resources/seokeywords.ts)

<details>
<summary><code>getSeoKeywords(request?: Seokeywords.GetSeoKeywordsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fetch the SEO keywords defined in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.seokeywords.getSeoKeywords();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.seokeywords.getSeoKeywords().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>url?</code> | <code>string</code> | Specify a URL encoded URL |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.seokeywords.getSeoKeywords(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.seokeywords.getSeoKeywords(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Seoreport

> Source: [Seoreport](src/resources/seoreport.ts)

<details>
<summary><code>getANewSeoReport(request?: Seoreport.GetANewSeoReportRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Run an SEO report on a website that you specify.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.seoreport.getANewSeoReport();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.seoreport.getANewSeoReport().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>keyword?</code> | <code>string</code> | Specify a keyword for the SEO report |
| <code>url?</code> | <code>string</code> | Specify a URL encoded URL |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.seoreport.getANewSeoReport(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.seoreport.getANewSeoReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Subscription

> Source: [Subscription](src/resources/subscription.ts)

<details>
<summary><code>getSubscriptionCategories(options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the subscription categories defined in the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.subscription.getSubscriptionCategories();
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscription.getSubscriptionCategories().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscription.getSubscriptionCategories()`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.subscription.getSubscriptionCategories().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSubscriptionOptOutsByCategory(request?: Subscription.GetSubscriptionOptOutsByCategoryRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Download list of records specifically opted out of a specific category

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscription.getSubscriptionOptOutsByCategory();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscription.getSubscriptionOptOutsByCategory().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>category?</code> | <code>string</code> | Subscription Category Name |
| <code>count?</code> | <code>string</code> | Specify the number of elements to fetch. (Maximum=1000) |
| <code>offset?</code> | <code>string</code> | Specify the element offset to begin the fetch. (Default=0) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscription.getSubscriptionOptOutsByCategory(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.subscription.getSubscriptionOptOutsByCategory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setMultipleSubscriptionsByEmailAddress(request?: Subscription.SetMultipleSubscriptionsByEmailAddressRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add/remove individual records from a subscription category by email address.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscription.setMultipleSubscriptionsByEmailAddress();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscription.setMultipleSubscriptionsByEmailAddress().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Api1SubscriptionSetcategoriesRequest](src/models/api1-subscription-setcategories-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscription.setMultipleSubscriptionsByEmailAddress(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.subscription.setMultipleSubscriptionsByEmailAddress(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSubscriptionByEmail(request?: Subscription.UpdateSubscriptionByEmailRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add/remove individual records from a subscription category by email address.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscription.updateSubscriptionByEmail();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscription.updateSubscriptionByEmail().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Api1SubscriptionOptoutRequest](src/models/api1-subscription-optout-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscription.updateSubscriptionByEmail(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.subscription.updateSubscriptionByEmail(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Token

> Source: [Token](src/resources/token.ts)

<details>
<summary><code>grantTypePassword(request: Token.GrantTypePasswordRequest, options?: RequestOptions): ApiPromise&lt;TokenGrantTypePasswordResponse, Token.GrantTypePasswordError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use Username and password to get access token and refresh token

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.token.grantTypePassword({
    username: "some example string",
    password: "some example string",
    clientId: "some example string",
    clientSecret: "some example string",
  });
  // TODO: Handle 'response' of type TokenGrantTypePasswordResponse
} catch (err) {
  // TODO: Handle 'err' of type Token.GrantTypePasswordError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.token
  .grantTypePassword({
    username: "some example string",
    password: "some example string",
    clientId: "some example string",
    clientSecret: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TokenGrantTypePasswordResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>username</code> | <code>string</code> | Act-On username (email) for the account |
| <code>password</code> | <code>string</code> | Act-On password for the username |
| <code>clientId</code> | <code>string</code> | Client ID |
| <code>clientSecret</code> | <code>string</code> | Client Secret |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.token.grantTypePassword(request)`

- **OnSuccess**: <code>[TokenGrantTypePasswordResponse](src/models/token-grant-type-password-response.ts)</code>
- **OnError**: throws <code>[Token.GrantTypePasswordError](src/resources/token.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.token.grantTypePassword(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TokenGrantTypePasswordResponse, Token.GrantTypePasswordError&gt;</code>, with `result.value` of type <code>[TokenGrantTypePasswordResponse](src/models/token-grant-type-password-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>grantTypePasswordScott(options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Token.GrantTypePasswordScottError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.token.grantTypePasswordScott();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Token.GrantTypePasswordScottError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.token.grantTypePasswordScott().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.token.grantTypePasswordScott()`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Token.GrantTypePasswordScottError](src/resources/token.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.token.grantTypePasswordScott().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Token.GrantTypePasswordScottError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Ucl

> Source: [Ucl](src/resources/ucl.ts)

<details>
<summary><code>addASingleContactToTheActOnContactsList(request: Ucl.AddASingleContactToTheActOnContactsListRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.AddASingleContactToTheActOnContactsListError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.addASingleContactToTheActOnContactsList({
    accountId: "some example string",
    createContactMethod: CreateContactMethod.Email,
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.AddASingleContactToTheActOnContactsListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .addASingleContactToTheActOnContactsList({
    accountId: "some example string",
    createContactMethod: CreateContactMethod.Email,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>createContactMethod</code> | <code>[CreateContactMethod](src/models/create-contact-method.ts)</code> | The method used for creating a new contact |
| <code>body?</code> | <code>[UclV2ContactRequest](src/models/ucl-v2-contact-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.addASingleContactToTheActOnContactsList(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.AddASingleContactToTheActOnContactsListError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.addASingleContactToTheActOnContactsList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.AddASingleContactToTheActOnContactsListError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>addContactsToADirectSelectSegment(request: Ucl.AddContactsToADirectSelectSegmentRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.AddContactsToADirectSelectSegmentError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.addContactsToADirectSelectSegment({
    accountId: "some example string",
    segmentId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.AddContactsToADirectSelectSegmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .addContactsToADirectSelectSegment({ accountId: "some example string", segmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>segmentId</code> | <code>string</code> | The Act-On segment Id for this request |
| <code>body?</code> | <code>[UclV2SegmentContactsRequest](src/models/ucl-v2-segment-contacts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.addContactsToADirectSelectSegment(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.AddContactsToADirectSelectSegmentError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.addContactsToADirectSelectSegment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.AddContactsToADirectSelectSegmentError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>addContactsToADirectSelectSegmentByExternalId(request: Ucl.AddContactsToADirectSelectSegmentByExternalIdRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.AddContactsToADirectSelectSegmentByExternalIdError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.addContactsToADirectSelectSegmentByExternalId({
    accountId: "some example string",
    segmentId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.AddContactsToADirectSelectSegmentByExternalIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .addContactsToADirectSelectSegmentByExternalId({
    accountId: "some example string",
    segmentId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>segmentId</code> | <code>string</code> | The Act-On segment Id for this request |
| <code>body?</code> | <code>[UclV2SegmentExternalIdContactsRequest](src/models/ucl-v2-segment-external-id-contacts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.addContactsToADirectSelectSegmentByExternalId(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.AddContactsToADirectSelectSegmentByExternalIdError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.addContactsToADirectSelectSegmentByExternalId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.AddContactsToADirectSelectSegmentByExternalIdError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>addField(request: Ucl.AddFieldRequest, options?: RequestOptions): ApiPromise&lt;UclV2SchemaFieldResponse, Ucl.AddFieldError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.addField({
    accountId: "some example string",
    body: { name: "New Text Column", type: Type.Text },
  });
  // TODO: Handle 'response' of type UclV2SchemaFieldResponse
} catch (err) {
  // TODO: Handle 'err' of type Ucl.AddFieldError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .addField({ accountId: "some example string", body: { name: "New Text Column", type: Type.Text } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UclV2SchemaFieldResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>body?</code> | <code>[UclV2SchemaFieldRequest](src/models/ucl-v2-schema-field-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.addField(request)`

- **OnSuccess**: <code>[UclV2SchemaFieldResponse](src/models/unions/ucl-v2-schema-field-response.ts)</code>
- **OnError**: throws <code>[Ucl.AddFieldError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.addField(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UclV2SchemaFieldResponse, Ucl.AddFieldError&gt;</code>, with `result.value` of type <code>[UclV2SchemaFieldResponse](src/models/unions/ucl-v2-schema-field-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createASegment(request: Ucl.CreateASegmentRequest, options?: RequestOptions): ApiPromise&lt;UclV2SegmentResponse, Ucl.CreateASegmentError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.createASegment({
    accountId: 1,
    body: {
      name: "DS Segment Name",
      parentId: "l-unified-contacts",
      type: TypeUclV2SegmentRequest.DirectSelect,
    },
  });
  // TODO: Handle 'response' of type UclV2SegmentResponse
} catch (err) {
  // TODO: Handle 'err' of type Ucl.CreateASegmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .createASegment({
    accountId: 1,
    body: {
      name: "DS Segment Name",
      parentId: "l-unified-contacts",
      type: TypeUclV2SegmentRequest.DirectSelect,
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UclV2SegmentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>number</code> | The Act-On account Id for this request |
| <code>body?</code> | <code>[UclV2SegmentRequest](src/models/ucl-v2-segment-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.createASegment(request)`

- **OnSuccess**: <code>[UclV2SegmentResponse](src/models/ucl-v2-segment-response.ts)</code>
- **OnError**: throws <code>[Ucl.CreateASegmentError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.createASegment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UclV2SegmentResponse, Ucl.CreateASegmentError&gt;</code>, with `result.value` of type <code>[UclV2SegmentResponse](src/models/ucl-v2-segment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createAnImportDefinition(request: Ucl.CreateAnImportDefinitionRequest, options?: RequestOptions): ApiPromise&lt;UclV2ImportDefinitionResponse, Ucl.CreateAnImportDefinitionError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.createAnImportDefinition({ accountId: 1 });
  // TODO: Handle 'response' of type UclV2ImportDefinitionResponse
} catch (err) {
  // TODO: Handle 'err' of type Ucl.CreateAnImportDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl.createAnImportDefinition({ accountId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UclV2ImportDefinitionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>number</code> | The Act-On account Id for this request |
| <code>body?</code> | <code>[UclV2ImportDefinitionRequest](src/models/ucl-v2-import-definition-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.createAnImportDefinition(request)`

- **OnSuccess**: <code>[UclV2ImportDefinitionResponse](src/models/ucl-v2-import-definition-response.ts)</code>
- **OnError**: throws <code>[Ucl.CreateAnImportDefinitionError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.createAnImportDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UclV2ImportDefinitionResponse, Ucl.CreateAnImportDefinitionError&gt;</code>, with `result.value` of type <code>[UclV2ImportDefinitionResponse](src/models/ucl-v2-import-definition-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteContactInTheActOnContactsListByEmailAddress(request: Ucl.DeleteContactInTheActOnContactsListByEmailAddressRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.DeleteContactInTheActOnContactsListByEmailAddressError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.deleteContactInTheActOnContactsListByEmailAddress({
    accountId: "some example string",
    emailAddress: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.DeleteContactInTheActOnContactsListByEmailAddressError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .deleteContactInTheActOnContactsListByEmailAddress({
    accountId: "some example string",
    emailAddress: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>emailAddress</code> | <code>string</code> | The email address of the contact to delete |
| <code>deleteContactPolicy?</code> | <code>string</code> | The policy to delete the contact<br>**Default**: "OLDEST_CONTACT" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.deleteContactInTheActOnContactsListByEmailAddress(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.DeleteContactInTheActOnContactsListByEmailAddressError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.deleteContactInTheActOnContactsListByEmailAddress(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.DeleteContactInTheActOnContactsListByEmailAddressError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteContactInTheActOnContactsListByExternalidAndObjectType(request: Ucl.DeleteContactInTheActOnContactsListByExternalidAndObjectTypeRequest, options?: RequestOptions): ApiPromise&lt;boolean, Ucl.DeleteContactInTheActOnContactsListByExternalidAndObjectTypeError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.deleteContactInTheActOnContactsListByExternalidAndObjectType({
    accountId: "some example string",
    externalId: "some example string",
    objectType: "some example string",
  });
  // TODO: Handle 'response' of type boolean
} catch (err) {
  // TODO: Handle 'err' of type Ucl.DeleteContactInTheActOnContactsListByExternalidAndObjectTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .deleteContactInTheActOnContactsListByExternalidAndObjectType({
    accountId: "some example string",
    externalId: "some example string",
    objectType: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type boolean
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>externalId</code> | <code>string</code> | The externalId of the contact to delete |
| <code>objectType</code> | <code>string</code> | The object type of the contact to delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.deleteContactInTheActOnContactsListByExternalidAndObjectType(request)`

- **OnSuccess**: <code>boolean</code>
- **OnError**: throws <code>[Ucl.DeleteContactInTheActOnContactsListByExternalidAndObjectTypeError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.deleteContactInTheActOnContactsListByExternalidAndObjectType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;boolean, Ucl.DeleteContactInTheActOnContactsListByExternalidAndObjectTypeError&gt;</code>, with `result.value` of type <code>boolean</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteContactsInTheActOnContactsListByEmails(request: Ucl.DeleteContactsInTheActOnContactsListByEmailsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.DeleteContactsInTheActOnContactsListByEmailsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.deleteContactsInTheActOnContactsListByEmails({
    accountId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.DeleteContactsInTheActOnContactsListByEmailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .deleteContactsInTheActOnContactsListByEmails({ accountId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>deleteContactPolicy?</code> | <code>string</code> | The policy to delete the contacts<br>**Default**: "OLDEST_CONTACT" |
| <code>body?</code> | <code>[UclV2ContactEmailsRequest](src/models/ucl-v2-contact-emails-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.deleteContactsInTheActOnContactsListByEmails(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.DeleteContactsInTheActOnContactsListByEmailsError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.deleteContactsInTheActOnContactsListByEmails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.DeleteContactsInTheActOnContactsListByEmailsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteContactsInTheActOnContactsListByIds(request: Ucl.DeleteContactsInTheActOnContactsListByIdsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.DeleteContactsInTheActOnContactsListByIdsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.deleteContactsInTheActOnContactsListByIds({
    accountId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.DeleteContactsInTheActOnContactsListByIdsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .deleteContactsInTheActOnContactsListByIds({ accountId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>body?</code> | <code>[UclV2ContactIdsRequest](src/models/ucl-v2-contact-ids-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.deleteContactsInTheActOnContactsListByIds(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.DeleteContactsInTheActOnContactsListByIdsError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.deleteContactsInTheActOnContactsListByIds(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.DeleteContactsInTheActOnContactsListByIdsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteField(request: Ucl.DeleteFieldRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.DeleteFieldError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.deleteField({
    accountId: "some example string",
    fieldId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.DeleteFieldError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .deleteField({ accountId: "some example string", fieldId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>fieldId</code> | <code>string</code> | The fieldId of the field to delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.deleteField(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.DeleteFieldError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.deleteField(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.DeleteFieldError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteImportDefinitionById(request: Ucl.DeleteImportDefinitionByIdRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.DeleteImportDefinitionByIdError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.deleteImportDefinitionById({
    accountId: "some example string",
    importDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.DeleteImportDefinitionByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .deleteImportDefinitionById({ accountId: "some example string", importDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>importDefinitionId</code> | <code>string</code> | The Id of the import definition to delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.deleteImportDefinitionById(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.DeleteImportDefinitionByIdError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.deleteImportDefinitionById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.DeleteImportDefinitionByIdError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSegment(request: Ucl.DeleteSegmentRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.DeleteSegmentError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.deleteSegment({
    accountId: "some example string",
    segmentId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.DeleteSegmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .deleteSegment({ accountId: "some example string", segmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>segmentId</code> | <code>string</code> | The Act-On segment Id for this request |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.deleteSegment(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.DeleteSegmentError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.deleteSegment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.DeleteSegmentError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAllScoresForAContactByEmailAddress(request: Ucl.GetAllScoresForAContactByEmailAddressRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.GetAllScoresForAContactByEmailAddressError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.getAllScoresForAContactByEmailAddress({
    accountId: "some example string",
    emailAddress: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.GetAllScoresForAContactByEmailAddressError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .getAllScoresForAContactByEmailAddress({
    accountId: "some example string",
    emailAddress: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>emailAddress</code> | <code>string</code> | The email address of the contact to retrieve the score cards |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.getAllScoresForAContactByEmailAddress(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.GetAllScoresForAContactByEmailAddressError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.getAllScoresForAContactByEmailAddress(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.GetAllScoresForAContactByEmailAddressError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAllScoresForAContactByExternalidAndObjectType(request: Ucl.GetAllScoresForAContactByExternalidAndObjectTypeRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.GetAllScoresForAContactByExternalidAndObjectTypeError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.getAllScoresForAContactByExternalidAndObjectType({
    accountId: "some example string",
    externalId: "some example string",
    objectType: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.GetAllScoresForAContactByExternalidAndObjectTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .getAllScoresForAContactByExternalidAndObjectType({
    accountId: "some example string",
    externalId: "some example string",
    objectType: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>externalId</code> | <code>string</code> | The externalId of the contact to retrieve the score cards |
| <code>objectType</code> | <code>string</code> | The objectType of the contact to retrieve the score cards |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.getAllScoresForAContactByExternalidAndObjectType(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.GetAllScoresForAContactByExternalidAndObjectTypeError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.getAllScoresForAContactByExternalidAndObjectType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.GetAllScoresForAContactByExternalidAndObjectTypeError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAllScoresForAContactById(request: Ucl.GetAllScoresForAContactByIdRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.GetAllScoresForAContactByIdError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.getAllScoresForAContactById({
    accountId: "some example string",
    id: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.GetAllScoresForAContactByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .getAllScoresForAContactById({ accountId: "some example string", id: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>id</code> | <code>string</code> | The id of the contact to retrieve the score cards |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.getAllScoresForAContactById(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.GetAllScoresForAContactByIdError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.getAllScoresForAContactById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.GetAllScoresForAContactByIdError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAllSegmentsThatTheContactBelongByEmailAddress(request: Ucl.GetAllSegmentsThatTheContactBelongByEmailAddressRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.GetAllSegmentsThatTheContactBelongByEmailAddressError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.getAllSegmentsThatTheContactBelongByEmailAddress({
    accountId: "some example string",
    emailAddress: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.GetAllSegmentsThatTheContactBelongByEmailAddressError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .getAllSegmentsThatTheContactBelongByEmailAddress({
    accountId: "some example string",
    emailAddress: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>emailAddress</code> | <code>string</code> | The email address of the contact to find the segments it belongs |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.getAllSegmentsThatTheContactBelongByEmailAddress(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.GetAllSegmentsThatTheContactBelongByEmailAddressError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.getAllSegmentsThatTheContactBelongByEmailAddress(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.GetAllSegmentsThatTheContactBelongByEmailAddressError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAllSegmentsThatTheContactBelongByExternalidAndObjectType(request: Ucl.GetAllSegmentsThatTheContactBelongByExternalidAndObjectTypeRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.GetAllSegmentsThatTheContactBelongByExternalidAndObjectTypeError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.getAllSegmentsThatTheContactBelongByExternalidAndObjectType({
    accountId: "some example string",
    externalId: "some example string",
    objectType: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.GetAllSegmentsThatTheContactBelongByExternalidAndObjectTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .getAllSegmentsThatTheContactBelongByExternalidAndObjectType({
    accountId: "some example string",
    externalId: "some example string",
    objectType: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>externalId</code> | <code>string</code> | The externalId of the contact to find the segments it belongs |
| <code>objectType</code> | <code>string</code> | The objectType of the contact to find the segments it belongs |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.getAllSegmentsThatTheContactBelongByExternalidAndObjectType(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.GetAllSegmentsThatTheContactBelongByExternalidAndObjectTypeError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.getAllSegmentsThatTheContactBelongByExternalidAndObjectType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.GetAllSegmentsThatTheContactBelongByExternalidAndObjectTypeError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAllSegmentsThatTheContactBelongById(request: Ucl.GetAllSegmentsThatTheContactBelongByIdRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.GetAllSegmentsThatTheContactBelongByIdError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.getAllSegmentsThatTheContactBelongById({
    accountId: "some example string",
    id: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.GetAllSegmentsThatTheContactBelongByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .getAllSegmentsThatTheContactBelongById({ accountId: "some example string", id: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>id</code> | <code>string</code> | The id of the contact to find the segments it belongs |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.getAllSegmentsThatTheContactBelongById(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.GetAllSegmentsThatTheContactBelongByIdError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.getAllSegmentsThatTheContactBelongById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.GetAllSegmentsThatTheContactBelongByIdError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContactHistoryByEmailAddress(request: Ucl.GetContactHistoryByEmailAddressRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.GetContactHistoryByEmailAddressError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.getContactHistoryByEmailAddress({
    accountId: "some example string",
    emailAddress: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.GetContactHistoryByEmailAddressError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .getContactHistoryByEmailAddress({ accountId: "some example string", emailAddress: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>emailAddress</code> | <code>string</code> | The email address of the contact to retrieve the timeline data |
| <code>monthsOfPastData?</code> | <code>string</code> | The number of past months of data to retrieve the activities |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.getContactHistoryByEmailAddress(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.GetContactHistoryByEmailAddressError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.getContactHistoryByEmailAddress(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.GetContactHistoryByEmailAddressError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContactHistoryByExternalidAndObjectType(request: Ucl.GetContactHistoryByExternalidAndObjectTypeRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.GetContactHistoryByExternalidAndObjectTypeError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.getContactHistoryByExternalidAndObjectType({
    accountId: "some example string",
    externalId: "some example string",
    objectType: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.GetContactHistoryByExternalidAndObjectTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .getContactHistoryByExternalidAndObjectType({
    accountId: "some example string",
    externalId: "some example string",
    objectType: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>externalId</code> | <code>string</code> | The externalId of the contact to retrieve the timeline data |
| <code>objectType</code> | <code>string</code> | The objectType of the contact to retrieve the timeline data |
| <code>monthsOfPastData?</code> | <code>string</code> | The number of past months of data to retrieve the activities |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.getContactHistoryByExternalidAndObjectType(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.GetContactHistoryByExternalidAndObjectTypeError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.getContactHistoryByExternalidAndObjectType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.GetContactHistoryByExternalidAndObjectTypeError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContactHistoryById(request: Ucl.GetContactHistoryByIdRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.GetContactHistoryByIdError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.getContactHistoryById({
    accountId: "some example string",
    id: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.GetContactHistoryByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .getContactHistoryById({ accountId: "some example string", id: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>id</code> | <code>string</code> | The id of the contact to retrieve the timeline data |
| <code>monthsOfPastData?</code> | <code>string</code> | The number of past months of data to retrieve the activities |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.getContactHistoryById(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.GetContactHistoryByIdError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.getContactHistoryById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.GetContactHistoryByIdError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContactInTheActOnContactsListByCookieId(request: Ucl.GetContactInTheActOnContactsListByCookieIdRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.GetContactInTheActOnContactsListByCookieIdError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.getContactInTheActOnContactsListByCookieId({
    accountId: "some example string",
    cookieId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.GetContactInTheActOnContactsListByCookieIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .getContactInTheActOnContactsListByCookieId({
    accountId: "some example string",
    cookieId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>cookieId</code> | <code>string</code> | The cookieId of the contact to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.getContactInTheActOnContactsListByCookieId(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.GetContactInTheActOnContactsListByCookieIdError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.getContactInTheActOnContactsListByCookieId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.GetContactInTheActOnContactsListByCookieIdError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContactInTheActOnContactsListByExternalidAndObjectType(request: Ucl.GetContactInTheActOnContactsListByExternalidAndObjectTypeRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.GetContactInTheActOnContactsListByExternalidAndObjectTypeError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.getContactInTheActOnContactsListByExternalidAndObjectType({
    accountId: "some example string",
    externalId: "some example string",
    objectType: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.GetContactInTheActOnContactsListByExternalidAndObjectTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .getContactInTheActOnContactsListByExternalidAndObjectType({
    accountId: "some example string",
    externalId: "some example string",
    objectType: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>externalId</code> | <code>string</code> | The externalId of the contact to retrieve |
| <code>objectType</code> | <code>string</code> | The object type of the contact to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.getContactInTheActOnContactsListByExternalidAndObjectType(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.GetContactInTheActOnContactsListByExternalidAndObjectTypeError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.getContactInTheActOnContactsListByExternalidAndObjectType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.GetContactInTheActOnContactsListByExternalidAndObjectTypeError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContactInTheActOnContactsListById(request: Ucl.GetContactInTheActOnContactsListByIdRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.GetContactInTheActOnContactsListByIdError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.getContactInTheActOnContactsListById({
    accountId: "some example string",
    id: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.GetContactInTheActOnContactsListByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .getContactInTheActOnContactsListById({ accountId: "some example string", id: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>id</code> | <code>string</code> | The id of the contact to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.getContactInTheActOnContactsListById(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.GetContactInTheActOnContactsListByIdError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.getContactInTheActOnContactsListById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.GetContactInTheActOnContactsListByIdError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContactsFromASegment(request: Ucl.GetContactsFromASegmentRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.GetContactsFromASegmentError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.getContactsFromASegment({
    accountId: "some example string",
    segmentId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.GetContactsFromASegmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .getContactsFromASegment({ accountId: "some example string", segmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>segmentId</code> | <code>string</code> | The Act-On segment Id for this request |
| <code>page?</code> | <code>number</code> | The page number to return<br>**Default**: 0 |
| <code>pageSize?</code> | <code>number</code> | The number of results to return per page<br>**Default**: 50 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.getContactsFromASegment(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.GetContactsFromASegmentError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.getContactsFromASegment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.GetContactsFromASegmentError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContactsFromTheActOnContactsList(request: Ucl.GetContactsFromTheActOnContactsListRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.GetContactsFromTheActOnContactsListError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.getContactsFromTheActOnContactsList({ accountId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.GetContactsFromTheActOnContactsListError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .getContactsFromTheActOnContactsList({ accountId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>createdAfter?</code> | <code>string</code> | Optional filter for retrieving records created after the specified timestamp in seconds <p>Use Example Value: Unix Timestamp in seconds</p> |
| <code>createdBefore?</code> | <code>string</code> | Optional filter for retrieving records created before the specified timestamp in seconds <p>Use Example Value: Unix Timestamp in seconds</p> |
| <code>page?</code> | <code>number</code> | The page number to retrieve<br>**Default**: 0 |
| <code>pageSize?</code> | <code>number</code> | The number of records to retrieve per page<br>**Default**: 50 |
| <code>updatedAfter?</code> | <code>string</code> | Optional filter for retrieving records updated after the specified timestamp in seconds <p>Use Example Value: Unix Timestamp in seconds</p> |
| <code>updatedBefore?</code> | <code>string</code> | Optional filter for retrieving records updated before the specified timestamp in seconds <p>Use Example Value: Unix Timestamp in seconds</p> |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.getContactsFromTheActOnContactsList(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.GetContactsFromTheActOnContactsListError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.getContactsFromTheActOnContactsList(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.GetContactsFromTheActOnContactsListError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContactsFromTheActOnContactsListByEmailAddress(request: Ucl.GetContactsFromTheActOnContactsListByEmailAddressRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.GetContactsFromTheActOnContactsListByEmailAddressError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.getContactsFromTheActOnContactsListByEmailAddress({
    accountId: "some example string",
    emailAddress: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.GetContactsFromTheActOnContactsListByEmailAddressError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .getContactsFromTheActOnContactsListByEmailAddress({
    accountId: "some example string",
    emailAddress: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>emailAddress</code> | <code>string</code> | The email address of the contact to retrieve |
| <code>page?</code> | <code>number</code> | The page number to retrieve<br>**Default**: 0 |
| <code>pageSize?</code> | <code>number</code> | The number of records to retrieve per page<br>**Default**: 2 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.getContactsFromTheActOnContactsListByEmailAddress(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.GetContactsFromTheActOnContactsListByEmailAddressError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.getContactsFromTheActOnContactsListByEmailAddress(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.GetContactsFromTheActOnContactsListByEmailAddressError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContactsFromTheActOnContactsListSpecifyingTheFieldsToBeReturned(request: Ucl.GetContactsFromTheActOnContactsListSpecifyingTheFieldsToBeReturnedRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.GetContactsFromTheActOnContactsListSpecifyingTheFieldsToBeReturnedError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.getContactsFromTheActOnContactsListSpecifyingTheFieldsToBeReturned({
    accountId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.GetContactsFromTheActOnContactsListSpecifyingTheFieldsToBeReturnedError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .getContactsFromTheActOnContactsListSpecifyingTheFieldsToBeReturned({ accountId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>createdAfter?</code> | <code>string</code> | Optional filter for retrieving records created after the specified timestamp in seconds <p>Use example value: Unix Timestamp in seconds</p> |
| <code>createdBefore?</code> | <code>string</code> | Optional filter for retrieving records created before the specified timestamp in seconds |
| <code>page?</code> | <code>number</code> | The page number to retrieve<br>**Default**: 0 |
| <code>pageSize?</code> | <code>number</code> | The number of records to retrieve per page<br>**Default**: 50 |
| <code>updatedAfter?</code> | <code>string</code> | Optional filter for retrieving records updated after the specified timestamp in seconds  <p>Use example value: Unix Timestamp in seconds</p> |
| <code>updatedBefore?</code> | <code>string</code> | Optional filter for retrieving records updated before the specified timestamp in seconds  <p>Use example value: Unix Timestamp in seconds</p> |
| <code>body?</code> | <code>[UclV2ContactByFieldsRequest](src/models/ucl-v2-contact-by-fields-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.getContactsFromTheActOnContactsListSpecifyingTheFieldsToBeReturned(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.GetContactsFromTheActOnContactsListSpecifyingTheFieldsToBeReturnedError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.getContactsFromTheActOnContactsListSpecifyingTheFieldsToBeReturned(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.GetContactsFromTheActOnContactsListSpecifyingTheFieldsToBeReturnedError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getImportDefinitionById(request: Ucl.GetImportDefinitionByIdRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.GetImportDefinitionByIdError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.getImportDefinitionById({
    accountId: "some example string",
    importDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.GetImportDefinitionByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .getImportDefinitionById({ accountId: "some example string", importDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>importDefinitionId</code> | <code>string</code> | The Id of the import definition to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.getImportDefinitionById(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.GetImportDefinitionByIdError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.getImportDefinitionById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.GetImportDefinitionByIdError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getImportDefinitions(request: Ucl.GetImportDefinitionsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.GetImportDefinitionsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.getImportDefinitions({ accountId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.GetImportDefinitionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl.getImportDefinitions({ accountId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.getImportDefinitions(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.GetImportDefinitionsError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.getImportDefinitions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.GetImportDefinitionsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getImportStatus(request: Ucl.GetImportStatusRequest, options?: RequestOptions): ApiPromise&lt;UclV2ImportStatusResponse, Ucl.GetImportStatusError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.getImportStatus({
    accountId: "some example string",
    importId: "some example string",
  });
  // TODO: Handle 'response' of type UclV2ImportStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type Ucl.GetImportStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .getImportStatus({ accountId: "some example string", importId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UclV2ImportStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>importId</code> | <code>string</code> | The Id of the import to retrieve |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.getImportStatus(request)`

- **OnSuccess**: <code>[UclV2ImportStatusResponse](src/models/ucl-v2-import-status-response.ts)</code>
- **OnError**: throws <code>[Ucl.GetImportStatusError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.getImportStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UclV2ImportStatusResponse, Ucl.GetImportStatusError&gt;</code>, with `result.value` of type <code>[UclV2ImportStatusResponse](src/models/ucl-v2-import-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSchema(request: Ucl.GetSchemaRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.GetSchemaError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.getSchema({ accountId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.GetSchemaError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl.getSchema({ accountId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>skipHidden?</code> | <code>boolean</code> | If hidden columns should be included in the response<br>**Default**: true |
| <code>skipReadOnly?</code> | <code>boolean</code> | If read-only columns should be included in the response<br>**Default**: true |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.getSchema(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.GetSchemaError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.getSchema(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.GetSchemaError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSegmentById(request: Ucl.GetSegmentByIdRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.GetSegmentByIdError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.getSegmentById({
    accountId: "some example string",
    segmentId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.GetSegmentByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .getSegmentById({ accountId: "some example string", segmentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>segmentId</code> | <code>string</code> | The Act-On segment Id for this request |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.getSegmentById(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.GetSegmentByIdError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.getSegmentById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.GetSegmentByIdError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSegments(request: Ucl.GetSegmentsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.GetSegmentsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.getSegments({ accountId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.GetSegmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl.getSegments({ accountId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>page?</code> | <code>number</code> | The page number to retrieve<br>**Default**: 0 |
| <code>pageSize?</code> | <code>number</code> | The number of results to return per page<br>**Default**: 50 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.getSegments(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.GetSegmentsError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.getSegments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.GetSegmentsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>importContacts(request: Ucl.ImportContactsRequest, options?: RequestOptions): ApiPromise&lt;UclV2ImportContactsResponse, Ucl.ImportContactsError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.importContacts({ accountId: 1, importDefinitionId: 1 });
  // TODO: Handle 'response' of type UclV2ImportContactsResponse
} catch (err) {
  // TODO: Handle 'err' of type Ucl.ImportContactsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl.importContacts({ accountId: 1, importDefinitionId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UclV2ImportContactsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>number</code> | accountId |
| <code>importDefinitionId</code> | <code>number</code> | The id of the import definition |
| <code>cleanupImportDefinition?</code> | <code>boolean</code> | Whether to delete the import definition after the import<br>**Default**: false |
| <code>body?</code> | <code>[UclV2ImportContactsRequest](src/models/ucl-v2-import-contacts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.importContacts(request)`

- **OnSuccess**: <code>[UclV2ImportContactsResponse](src/models/ucl-v2-import-contacts-response.ts)</code>
- **OnError**: throws <code>[Ucl.ImportContactsError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.importContacts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UclV2ImportContactsResponse, Ucl.ImportContactsError&gt;</code>, with `result.value` of type <code>[UclV2ImportContactsResponse](src/models/ucl-v2-import-contacts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeContactsFromDirectSelectSegment(request: Ucl.RemoveContactsFromDirectSelectSegmentRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.RemoveContactsFromDirectSelectSegmentError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.removeContactsFromDirectSelectSegment({
    accountId: "some example string",
    segmentId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.RemoveContactsFromDirectSelectSegmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .removeContactsFromDirectSelectSegment({
    accountId: "some example string",
    segmentId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>segmentId</code> | <code>string</code> | The Act-On segment Id for this request |
| <code>body?</code> | <code>[UclV2SegmentContactsRequestRemoveContactsFromDirectSelectSegment](src/models/ucl-v2-segment-contacts-request-remove-contacts-from-direct-select-segment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.removeContactsFromDirectSelectSegment(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.RemoveContactsFromDirectSelectSegmentError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.removeContactsFromDirectSelectSegment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.RemoveContactsFromDirectSelectSegmentError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeContactsFromDirectSelectSegmentByEmail(request: Ucl.RemoveContactsFromDirectSelectSegmentByEmailRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.RemoveContactsFromDirectSelectSegmentByEmailError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.removeContactsFromDirectSelectSegmentByEmail({
    accountId: "some example string",
    segmentId: "some example string",
    email: "some example string",
    policy: "OLDEST_CONTACT",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.RemoveContactsFromDirectSelectSegmentByEmailError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .removeContactsFromDirectSelectSegmentByEmail({
    accountId: "some example string",
    segmentId: "some example string",
    email: "some example string",
    policy: "OLDEST_CONTACT",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>segmentId</code> | <code>string</code> | The Act-On segment Id for this request |
| <code>email</code> | <code>string</code> | The contact email for this request |
| <code>policy?</code> | <code>string</code> | The policy for this request<br>**Default**: "OLDEST_CONTACT" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.removeContactsFromDirectSelectSegmentByEmail(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.RemoveContactsFromDirectSelectSegmentByEmailError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.removeContactsFromDirectSelectSegmentByEmail(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.RemoveContactsFromDirectSelectSegmentByEmailError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeContactsFromDirectSelectSegmentByExternalId(request: Ucl.RemoveContactsFromDirectSelectSegmentByExternalIdRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.RemoveContactsFromDirectSelectSegmentByExternalIdError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.removeContactsFromDirectSelectSegmentByExternalId({
    accountId: "some example string",
    segmentId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.RemoveContactsFromDirectSelectSegmentByExternalIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .removeContactsFromDirectSelectSegmentByExternalId({
    accountId: "some example string",
    segmentId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>segmentId</code> | <code>string</code> | The Act-On segment Id for this request |
| <code>body?</code> | <code>[UclV2SegmentExternalIdContactsRequest](src/models/ucl-v2-segment-external-id-contacts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.removeContactsFromDirectSelectSegmentByExternalId(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.RemoveContactsFromDirectSelectSegmentByExternalIdError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.removeContactsFromDirectSelectSegmentByExternalId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.RemoveContactsFromDirectSelectSegmentByExternalIdError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>testApi(request: Ucl.TestApiRequest, options?: RequestOptions): ApiPromise&lt;UclV2UclV2ImportContactsResponse, Ucl.TestApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create one or more users for an account. Each user is sent as an element in a JSON array.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.testApi({ accountId: 1, importDefinitionId: 1 });
  // TODO: Handle 'response' of type UclV2UclV2ImportContactsResponse
} catch (err) {
  // TODO: Handle 'err' of type Ucl.TestApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl.testApi({ accountId: 1, importDefinitionId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UclV2UclV2ImportContactsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>number</code> | - |
| <code>importDefinitionId</code> | <code>number</code> | - |
| <code>rawBody?</code> | <code>string</code> | JSON object with the following required keys: userType, email, firstName, lastName, password. |
| <code>filter?</code> | <code>[Filter](src/models/filter.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.testApi(request)`

- **OnSuccess**: <code>[UclV2UclV2ImportContactsResponse](src/models/ucl-v2-ucl-v2-import-contacts-response.ts)</code>
- **OnError**: throws <code>[Ucl.TestApiError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.testApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UclV2UclV2ImportContactsResponse, Ucl.TestApiError&gt;</code>, with `result.value` of type <code>[UclV2UclV2ImportContactsResponse](src/models/ucl-v2-ucl-v2-import-contacts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAnImportDefinition(request: Ucl.UpdateAnImportDefinitionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.UpdateAnImportDefinitionError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.updateAnImportDefinition({
    accountId: 1,
    importDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.UpdateAnImportDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .updateAnImportDefinition({ accountId: 1, importDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>number</code> | The Act-On account Id for this request |
| <code>importDefinitionId</code> | <code>string</code> | The Id of the import definition to update |
| <code>body?</code> | <code>[UclV2ImportDefinitionRequestUpdateAnImportDefinition](src/models/ucl-v2-import-definition-request-update-an-import-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.updateAnImportDefinition(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.UpdateAnImportDefinitionError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.updateAnImportDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.UpdateAnImportDefinitionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateContactInTheActOnContactsListByExternalidObjecttypeFallbackToEmailMatch(request: Ucl.UpdateContactInTheActOnContactsListByExternalidObjecttypeFallbackToEmailMatchRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.UpdateContactInTheActOnContactsListByExternalidObjecttypeFallbackToEmailMatchError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.ucl.updateContactInTheActOnContactsListByExternalidObjecttypeFallbackToEmailMatch({
      accountId: "some example string",
      externalId: "some example string",
      objectType: "some example string",
    });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.UpdateContactInTheActOnContactsListByExternalidObjecttypeFallbackToEmailMatchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .updateContactInTheActOnContactsListByExternalidObjecttypeFallbackToEmailMatch({
    accountId: "some example string",
    externalId: "some example string",
    objectType: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>externalId</code> | <code>string</code> | The externalId of the contact to update |
| <code>objectType</code> | <code>string</code> | The object type of the contact to update |
| <code>upsertContactPolicy?</code> | <code>[UpsertContactPolicy](src/models/upsert-contact-policy.ts)</code> | The policy to update the contacts<br>**Default**: "OLDEST_CONTACT" |
| <code>body?</code> | <code>[UclV2ContactExternalIdExternalIdRequest](src/models/ucl-v2-contact-external-id-external-id-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.updateContactInTheActOnContactsListByExternalidObjecttypeFallbackToEmailMatch(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.UpdateContactInTheActOnContactsListByExternalidObjecttypeFallbackToEmailMatchError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.updateContactInTheActOnContactsListByExternalidObjecttypeFallbackToEmailMatch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.UpdateContactInTheActOnContactsListByExternalidObjecttypeFallbackToEmailMatchError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateContactInTheActOnContactsListById(request: Ucl.UpdateContactInTheActOnContactsListByIdRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.UpdateContactInTheActOnContactsListByIdError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.updateContactInTheActOnContactsListById({
    accountId: "some example string",
    id: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.UpdateContactInTheActOnContactsListByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .updateContactInTheActOnContactsListById({ accountId: "some example string", id: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>id</code> | <code>string</code> | The id of the contact to update |
| <code>body?</code> | <code>[UclV2ContactIdRequest](src/models/ucl-v2-contact-id-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.updateContactInTheActOnContactsListById(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.UpdateContactInTheActOnContactsListByIdError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.updateContactInTheActOnContactsListById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.UpdateContactInTheActOnContactsListByIdError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateContactsInTheActOnContactsListByEmailAddress(request: Ucl.UpdateContactsInTheActOnContactsListByEmailAddressRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.UpdateContactsInTheActOnContactsListByEmailAddressError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.updateContactsInTheActOnContactsListByEmailAddress({
    accountId: "some example string",
    emailAddress: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.UpdateContactsInTheActOnContactsListByEmailAddressError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .updateContactsInTheActOnContactsListByEmailAddress({
    accountId: "some example string",
    emailAddress: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>emailAddress</code> | <code>string</code> | The email address of the contact to update |
| <code>upsertContactPolicy?</code> | <code>[UpsertContactPolicy](src/models/upsert-contact-policy.ts)</code> | The policy to update the contacts<br>**Default**: "OLDEST_CONTACT" |
| <code>body?</code> | <code>[UclV2ContactEmailRequest](src/models/ucl-v2-contact-email-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.updateContactsInTheActOnContactsListByEmailAddress(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.UpdateContactsInTheActOnContactsListByEmailAddressError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.updateContactsInTheActOnContactsListByEmailAddress(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.UpdateContactsInTheActOnContactsListByEmailAddressError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFielddefinition(request: Ucl.UpdateFielddefinitionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.UpdateFielddefinitionError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.updateFielddefinition({
    accountId: "some example string",
    fieldId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.UpdateFielddefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .updateFielddefinition({ accountId: "some example string", fieldId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>fieldId</code> | <code>string</code> | The fieldId of the field to update |
| <code>body?</code> | <code>[UclV2SchemaFieldRequestUpdateFielddefinition](src/models/ucl-v2-schema-field-request-update-fielddefinition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.updateFielddefinition(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.UpdateFielddefinitionError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.updateFielddefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.UpdateFielddefinitionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdated(request: Ucl.UpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdatedRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ucl.UpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdatedError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ucl.updateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdated({
    accountId: "some example string",
    segmentId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ucl.UpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdatedError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ucl
  .updateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdated({
    accountId: "some example string",
    segmentId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountId</code> | <code>string</code> | The Act-On account Id for this request |
| <code>segmentId</code> | <code>string</code> | The Act-On segment Id for this request |
| <code>body?</code> | <code>[UclV2SegmentRequestUpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdated](src/models/ucl-v2-segment-request-update-segment-if-its-adirect-select-segment-only-the-name-can-be-updated.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ucl.updateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdated(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ucl.UpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdatedError](src/resources/ucl.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ucl.updateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdated(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ucl.UpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdatedError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## User

> Source: [User](src/resources/user.ts)

<details>
<summary><code>createNewAccountUser(request?: User.CreateNewAccountUserRequest, options?: RequestOptions): ApiPromise&lt;Api1UserResponse[], ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create one or more users for an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.user.createNewAccountUser();
  // TODO: Handle 'response' of type Api1UserResponse[]
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.user.createNewAccountUser().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Api1UserResponse[]
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>rawBody?</code> | <code>string</code> | "[{\n\"userType\":\"Marketing\",\n\"email\":\"name3@act-on.net\",\n\"firstName\":\"fName1\",\n\"lastName\":\"Surname1\",\n\"password\":\"pwxxx123\",\n\"title\":\"Marketing Manager\",\n\"phoneNumber\":\"111-111-1111\",\n\"mobileNumber\":\"111-111-1111\",\n\"faxNumber\":\"111-111-1111\",\n\"timeZone\":\"PT\",\n\"sendEmailConfirmation\":\"Y\"\n}\n]" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.user.createNewAccountUser(request)`

- **OnSuccess**: <code>[Api1UserResponse](src/models/api1-user-response.ts)[]</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.user.createNewAccountUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Api1UserResponse[], ApiError&gt;</code>, with `result.value` of type <code>[Api1UserResponse](src/models/api1-user-response.ts)[]</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAccountUser(request: User.DeleteAccountUserRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete one user from an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.user.deleteAccountUser({ email: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.user.deleteAccountUser({ email: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>email</code> | <code>string</code> | Enter the email address of the user |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.user.deleteAccountUser(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.user.deleteAccountUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAccountUsers(request?: User.DeleteAccountUsersRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete one or more users from an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.user.deleteAccountUsers();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.user.deleteAccountUsers().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>rawBody?</code> | <code>string</code> | "[{\"email\":\"name3@act-on.net\"}]" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.user.deleteAccountUsers(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.user.deleteAccountUsers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[ActOnError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

