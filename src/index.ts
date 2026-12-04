export { ActOnClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { Account } from "./resources/account.js";
export { Campaigns } from "./resources/campaigns.js";
export { CustomDataDatasetApi } from "./resources/custom-data-dataset-api.js";
export { CustomDataQueryApi } from "./resources/custom-data-query-api.js";
export { CustomDataSchemaApi } from "./resources/custom-data-schema-api.js";
export { CustomEvents } from "./resources/custom-events.js";
export { Ete } from "./resources/ete.js";
export { Footer } from "./resources/footer.js";
export { Form } from "./resources/form.js";
export { Header } from "./resources/header.js";
export { Image } from "./resources/image.js";
export { List } from "./resources/list.js";
export { Logo } from "./resources/logo.js";
export { Media } from "./resources/media.js";
export { Medialink } from "./resources/medialink.js";
export { Message } from "./resources/message.js";
export { Page } from "./resources/page.js";
export { Program } from "./resources/program.js";
export { Seokeywords } from "./resources/seokeywords.js";
export { Seoreport } from "./resources/seoreport.js";
export { Subscription } from "./resources/subscription.js";
export { Token } from "./resources/token.js";
export { Ucl } from "./resources/ucl.js";
export { User } from "./resources/user.js";

export { invalidTemplate400Schema, type InvalidTemplate400 } from "./models/invalid-template400.js";
export { suppressed400Schema, type Suppressed400 } from "./models/suppressed400.js";
export {
  api1CustomeventsRequestSchema,
  type Api1CustomeventsRequest,
} from "./models/api1-customevents-request.js";
export { api1FooterRequestSchema, type Api1FooterRequest } from "./models/api1-footer-request.js";
export {
  api1FooterRequestAddANewFooterSchema,
  type Api1FooterRequestAddANewFooter,
} from "./models/api1-footer-request-add-anew-footer.js";
export {
  api1FormReport400ErrorSchema,
  type Api1FormReport400Error,
} from "./models/api1-form-report400-error.js";
export {
  api1FormReport400ErrorGetFormReportSchema,
  type Api1FormReport400ErrorGetFormReport,
} from "./models/api1-form-report400-error-get-form-report.js";
export {
  api1FormReportResponseSchema,
  type Api1FormReportResponse,
} from "./models/api1-form-report-response.js";
export { api1FormResponseSchema, type Api1FormResponse } from "./models/api1-form-response.js";
export { api1HeaderRequestSchema, type Api1HeaderRequest } from "./models/api1-header-request.js";
export {
  api1HeaderRequestAddAHeaderSchema,
  type Api1HeaderRequestAddAHeader,
} from "./models/api1-header-request-add-aheader.js";
export { api1Image400ErrorSchema, type Api1Image400Error } from "./models/api1-image400-error.js";
export {
  api1Image400ErrorAddAnImageSchema,
  type Api1Image400ErrorAddAnImage,
} from "./models/api1-image400-error-add-an-image.js";
export { api1Image404ErrorSchema, type Api1Image404Error } from "./models/api1-image404-error.js";
export {
  api1Image404ErrorDeleteAnImageSchema,
  type Api1Image404ErrorDeleteAnImage,
} from "./models/api1-image404-error-delete-an-image.js";
export { api1ImageRequestSchema, type Api1ImageRequest } from "./models/api1-image-request.js";
export {
  api1ImageRequestUpdateAnImageSchema,
  type Api1ImageRequestUpdateAnImage,
} from "./models/api1-image-request-update-an-image.js";
export { api1ImageResponseSchema, type Api1ImageResponse } from "./models/api1-image-response.js";
export {
  api1ImageResponseDeleteAnImageSchema,
  type Api1ImageResponseDeleteAnImage,
} from "./models/api1-image-response-delete-an-image.js";
export {
  api1ImageResponseGetAnImageSchema,
  type Api1ImageResponseGetAnImage,
} from "./models/api1-image-response-get-an-image.js";
export { api1ListOptinRequestSchema, type Api1ListOptinRequest } from "./models/api1-list-optin-request.js";
export {
  api1ListOptoutRequestSchema,
  type Api1ListOptoutRequest,
} from "./models/api1-list-optout-request.js";
export {
  api1ListRecord400ErrorSchema,
  type Api1ListRecord400Error,
} from "./models/api1-list-record400-error.js";
export {
  api1ListRecord400ErrorModelSchema,
  type Api1ListRecord400ErrorModel,
} from "./models/api1-list-record400-error-model.js";
export {
  api1ListRecordResponseSchema,
  type Api1ListRecordResponse,
} from "./models/api1-list-record-response.js";
export {
  api1ListRecordResponseAddAContactSchema,
  type Api1ListRecordResponseAddAContact,
} from "./models/api1-list-record-response-add-acontact.js";
export {
  api1ListRecordResponseDeleteRecordsFromAListSchema,
  type Api1ListRecordResponseDeleteRecordsFromAList,
} from "./models/api1-list-record-response-delete-records-from-alist.js";
export {
  api1ListRecordResponseDeleteRecordsFromAListWithFailedListAsFailedListListSchema,
  type Api1ListRecordResponseDeleteRecordsFromAListWithFailedListAsFailedListList,
} from "./models/api1-list-record-response-delete-records-from-alist-with-failed-list-as-failed-list-list.js";
export { api1ListRequestSchema, type Api1ListRequest } from "./models/api1-list-request.js";
export {
  api1ListRequestUpdateOrMergeAListSchema,
  type Api1ListRequestUpdateOrMergeAList,
} from "./models/api1-list-request-update-or-merge-alist.js";
export { api1ListResponseSchema, type Api1ListResponse } from "./models/api1-list-response.js";
export {
  api1ListResponseUpdateOrMergeAListSchema,
  type Api1ListResponseUpdateOrMergeAList,
} from "./models/api1-list-response-update-or-merge-alist.js";
export {
  api1ListResponseUpdateOrMergeAListOneOfSchema,
  type Api1ListResponseUpdateOrMergeAListOneOf,
} from "./models/unions/api1-list-response-update-or-merge-alist-one-of.js";
export {
  api1ListStatus400ErrorSchema,
  type Api1ListStatus400Error,
} from "./models/api1-list-status400-error.js";
export {
  api1ListStatus400ErrorGetListUploadStatusSchema,
  type Api1ListStatus400ErrorGetListUploadStatus,
} from "./models/api1-list-status400-error-get-list-upload-status.js";
export {
  api1ListStatusResponseSchema,
  type Api1ListStatusResponse,
} from "./models/unions/api1-list-status-response.js";
export { api1Logo400ErrorSchema, type Api1Logo400Error } from "./models/api1-logo400-error.js";
export {
  api1Logo400ErrorModelSchema,
  type Api1Logo400ErrorModel,
} from "./models/api1-logo400-error-model.js";
export { api1Logo404ErrorSchema, type Api1Logo404Error } from "./models/api1-logo404-error.js";
export {
  api1Logo404ErrorModelSchema,
  type Api1Logo404ErrorModel,
} from "./models/api1-logo404-error-model.js";
export { api1Logo422ErrorSchema, type Api1Logo422Error } from "./models/api1-logo422-error.js";
export {
  api1Logo422ErrorAddALogoSchema,
  type Api1Logo422ErrorAddALogo,
} from "./models/api1-logo422-error-add-alogo.js";
export { api1LogoRequestSchema, type Api1LogoRequest } from "./models/api1-logo-request.js";
export {
  api1LogoRequestUpdateALogoSchema,
  type Api1LogoRequestUpdateALogo,
} from "./models/api1-logo-request-update-alogo.js";
export { api1LogoResponseSchema, type Api1LogoResponse } from "./models/api1-logo-response.js";
export {
  api1LogoResponseWithStatusSchema,
  type Api1LogoResponseWithStatus,
} from "./models/api1-logo-response-with-status.js";
export {
  api1LogoResponseDeleteALogoSchema,
  type Api1LogoResponseDeleteALogo,
} from "./models/api1-logo-response-delete-alogo.js";
export {
  api1LogoResponseGetALogoSchema,
  type Api1LogoResponseGetALogo,
} from "./models/api1-logo-response-get-alogo.js";
export { api1Media400ErrorSchema, type Api1Media400Error } from "./models/api1-media400-error.js";
export {
  api1Media400ErrorUpdateMediaFileSchema,
  type Api1Media400ErrorUpdateMediaFile,
} from "./models/api1-media400-error-update-media-file.js";
export { api1Media403ErrorSchema, type Api1Media403Error } from "./models/api1-media403-error.js";
export {
  api1Media403ErrorAddAMediaFileSchema,
  type Api1Media403ErrorAddAMediaFile,
} from "./models/api1-media403-error-add-amedia-file.js";
export { api1Media404ErrorSchema, type Api1Media404Error } from "./models/api1-media404-error.js";
export {
  api1Media404ErrorDeleteAMediaObjectSchema,
  type Api1Media404ErrorDeleteAMediaObject,
} from "./models/api1-media404-error-delete-amedia-object.js";
export {
  api1MediaReport400ErrorSchema,
  type Api1MediaReport400Error,
} from "./models/api1-media-report400-error.js";
export {
  api1MediaReport400ErrorGetMediaReportSchema,
  type Api1MediaReport400ErrorGetMediaReport,
} from "./models/api1-media-report400-error-get-media-report.js";
export {
  api1MediaReportResponseSchema,
  type Api1MediaReportResponse,
} from "./models/api1-media-report-response.js";
export {
  api1MediaReportTimeline400ErrorSchema,
  type Api1MediaReportTimeline400Error,
} from "./models/api1-media-report-timeline400-error.js";
export {
  api1MediaReportTimeline400ErrorGetAMediaTimelineReportSchema,
  type Api1MediaReportTimeline400ErrorGetAMediaTimelineReport,
} from "./models/api1-media-report-timeline400-error-get-amedia-timeline-report.js";
export {
  api1MediaReportTimelineResponseSchema,
  type Api1MediaReportTimelineResponse,
} from "./models/api1-media-report-timeline-response.js";
export {
  api1MediaReportViews400ErrorSchema,
  type Api1MediaReportViews400Error,
} from "./models/api1-media-report-views400-error.js";
export {
  api1MediaReportViews400ErrorGetAMediaViewReportSchema,
  type Api1MediaReportViews400ErrorGetAMediaViewReport,
} from "./models/api1-media-report-views400-error-get-amedia-view-report.js";
export {
  api1MediaReportViewsResponseSchema,
  type Api1MediaReportViewsResponse,
} from "./models/api1-media-report-views-response.js";
export { api1MediaRequestSchema, type Api1MediaRequest } from "./models/api1-media-request.js";
export {
  api1MediaRequestAddAMediaFileSchema,
  type Api1MediaRequestAddAMediaFile,
} from "./models/api1-media-request-add-amedia-file.js";
export { api1MediaResponseSchema, type Api1MediaResponse } from "./models/api1-media-response.js";
export {
  api1MediaResponseWithStatusSchema,
  type Api1MediaResponseWithStatus,
} from "./models/api1-media-response-with-status.js";
export {
  api1MediaResponseDeleteAMediaObjectSchema,
  type Api1MediaResponseDeleteAMediaObject,
} from "./models/api1-media-response-delete-amedia-object.js";
export {
  api1MediaResponseGetMediaFileSchema,
  type Api1MediaResponseGetMediaFile,
} from "./models/api1-media-response-get-media-file.js";
export { api1Medialink400ErrorSchema, type Api1Medialink400Error } from "./models/api1-medialink400-error.js";
export {
  api1Medialink400ErrorAddAMediaLinkSchema,
  type Api1Medialink400ErrorAddAMediaLink,
} from "./models/api1-medialink400-error-add-amedia-link.js";
export { api1MedialinkRequestSchema, type Api1MedialinkRequest } from "./models/api1-medialink-request.js";
export {
  api1MessageReport400ErrorSchema,
  type Api1MessageReport400Error,
} from "./models/api1-message-report400-error.js";
export {
  api1MessageReport400ErrorModelSchema,
  type Api1MessageReport400ErrorModel,
} from "./models/api1-message-report400-error-model.js";
export {
  api1MessageReport404ErrorSchema,
  type Api1MessageReport404Error,
} from "./models/api1-message-report404-error.js";
export {
  api1MessageReport404ErrorGetMessageReportDrilldownSchema,
  type Api1MessageReport404ErrorGetMessageReportDrilldown,
} from "./models/api1-message-report404-error-get-message-report-drilldown.js";
export {
  api1MessageReportResponseSchema,
  type Api1MessageReportResponse,
} from "./models/api1-message-report-response.js";
export {
  api1MessageReportResponseGetMessageReportDrilldownSchema,
  type Api1MessageReportResponseGetMessageReportDrilldown,
} from "./models/api1-message-report-response-get-message-report-drilldown.js";
export { api1MessageRequestSchema, type Api1MessageRequest } from "./models/api1-message-request.js";
export {
  api1MessageRequestUpdateTemplateOrDraftMessageSchema,
  type Api1MessageRequestUpdateTemplateOrDraftMessage,
} from "./models/api1-message-request-update-template-or-draft-message.js";
export { api1MessageResponseSchema, type Api1MessageResponse } from "./models/api1-message-response.js";
export {
  api1MessageSendRequestSchema,
  type Api1MessageSendRequest,
} from "./models/api1-message-send-request.js";
export {
  api1MessageSendRequestResendAMessageSchema,
  type Api1MessageSendRequestResendAMessage,
} from "./models/api1-message-send-request-resend-amessage.js";
export {
  api1PageReport400ErrorSchema,
  type Api1PageReport400Error,
} from "./models/api1-page-report400-error.js";
export {
  api1PageReport400ErrorGetLandingPageReportSchema,
  type Api1PageReport400ErrorGetLandingPageReport,
} from "./models/api1-page-report400-error-get-landing-page-report.js";
export {
  api1PageReportResponseSchema,
  type Api1PageReportResponse,
} from "./models/api1-page-report-response.js";
export { api1PageResponseSchema, type Api1PageResponse } from "./models/api1-page-response.js";
export {
  api1SubscriptionOptoutRequestSchema,
  type Api1SubscriptionOptoutRequest,
} from "./models/api1-subscription-optout-request.js";
export {
  api1SubscriptionSetcategoriesRequestSchema,
  type Api1SubscriptionSetcategoriesRequest,
} from "./models/api1-subscription-setcategories-request.js";
export { api1UserResponseSchema, type Api1UserResponse } from "./models/api1-user-response.js";
export { BaseSelector, baseSelectorSchema } from "./models/base-selector.js";
export { conditionSchema, type Condition } from "./models/condition.js";
export {
  createDatasetRequestDtoSchema,
  type CreateDatasetRequestDto,
} from "./models/create-dataset-request-dto.js";
export {
  createSchemaRequestDtoSchema,
  type CreateSchemaRequestDto,
} from "./models/create-schema-request-dto.js";
export { dataSchema, type Data } from "./models/data.js";
export { dataQueryRequestDtoSchema, type DataQueryRequestDto } from "./models/data-query-request-dto.js";
export {
  dataUclV2ImportDefinitionResponseSchema,
  type DataUclV2ImportDefinitionResponse,
} from "./models/data-ucl-v2-import-definition-response.js";
export {
  deleteRecordsRequestDtoSchema,
  type DeleteRecordsRequestDto,
} from "./models/delete-records-request-dto.js";
export { Delimiter, delimiterSchema } from "./models/delimiter.js";
export { detailsSchema, type Details } from "./models/details.js";
export { Direction, directionSchema } from "./models/direction.js";
export { Duplicates, duplicatesSchema } from "./models/duplicates.js";
export { entryModelSchema, type EntryModel } from "./models/entry-model.js";
export {
  entryActOnApi1ImageApiSchema,
  type EntryActOnApi1ImageApi,
} from "./models/entry-act-on-api1-image-api.js";
export {
  entryActOnApi1MediaApiSchema,
  type EntryActOnApi1MediaApi,
} from "./models/entry-act-on-api1-media-api.js";
export {
  entryActOnApi1PageApiSchema,
  type EntryActOnApi1PageApi,
} from "./models/entry-act-on-api1-page-api.js";
export { eteV1Email500ErrorSchema, type EteV1Email500Error } from "./models/ete-v1-email500-error.js";
export {
  eteV1Email500ErrorEteRequestSchema,
  type EteV1Email500ErrorEteRequest,
} from "./models/ete-v1-email500-error-ete-request.js";
export { eteV1EmailResponseSchema, type EteV1EmailResponse } from "./models/ete-v1-email-response.js";
export {
  eteV1EmailResponseEteRequestSchema,
  type EteV1EmailResponseEteRequest,
} from "./models/unions/ete-v1-email-response-ete-request.js";
export { expressionSchema, type Expression } from "./models/expression.js";
export {
  ExpressionEvaluationType,
  expressionEvaluationTypeSchema,
} from "./models/expression-evaluation-type.js";
export { failedListSchema, type FailedList } from "./models/failed-list.js";
export { fieldDefinitionDtoSchema, type FieldDefinitionDto } from "./models/field-definition-dto.js";
export { httpErrorResponseSchema, type HttpErrorResponse } from "./models/http-error-response.js";
export {
  httpErrorResponseErrorSchema,
  type HttpErrorResponseError,
} from "./models/http-error-response-error.js";
export { incomingTrafficSchema, type IncomingTraffic } from "./models/incoming-traffic.js";
export { inputFileMissingSchema, type InputFileMissing } from "./models/input-file-missing.js";
export {
  invalidListInParameterSchema,
  type InvalidListInParameter,
} from "./models/invalid-list-in-parameter.js";
export {
  invalidListInMergespecSchema,
  type InvalidListInMergespec,
} from "./models/invalid-list-in-mergespec.js";
export { jobPendingSchema, type JobPending } from "./models/job-pending.js";
export { jobRunningSchema, type JobRunning } from "./models/job-running.js";
export { joinStrategyDtoSchema, type JoinStrategyDto } from "./models/join-strategy-dto.js";
export {
  joinStrategyDtoDataQueryRequestDtoSchema,
  type JoinStrategyDtoDataQueryRequestDto,
} from "./models/join-strategy-dto-data-query-request-dto.js";
export { mappingSchema, type Mapping } from "./models/mapping.js";
export { mappingDataSchema, type MappingData } from "./models/mapping-data.js";
export { MergeStrategy, mergeStrategySchema } from "./models/merge-strategy.js";
export { missingColumnSchema, type MissingColumn } from "./models/missing-column.js";
export { msgresultSchema, type Msgresult } from "./models/msgresult.js";
export { newCustomFieldSchema, type NewCustomField } from "./models/new-custom-field.js";
export { newStandardFieldSchema, type NewStandardField } from "./models/new-standard-field.js";
export { OtherSelector, otherSelectorSchema } from "./models/other-selector.js";
export { PageStrategy, pageStrategySchema } from "./models/page-strategy.js";
export { paginationDtoSchema, type PaginationDto } from "./models/pagination-dto.js";
export {
  paginationDtoDataQueryRequestDtoSchema,
  type PaginationDtoDataQueryRequestDto,
} from "./models/pagination-dto-data-query-request-dto.js";
export { Quote, quoteSchema } from "./models/quote.js";
export {
  relationshipDefinitionDtoSchema,
  type RelationshipDefinitionDto,
} from "./models/relationship-definition-dto.js";
export { resultSchema, type Result } from "./models/result.js";
export {
  resultActOnApi1LogoApiSchema,
  type ResultActOnApi1LogoApi,
} from "./models/result-act-on-api1-logo-api.js";
export { sortFieldDtoSchema, type SortFieldDto } from "./models/sort-field-dto.js";
export { sourceSchema, type Source } from "./models/source.js";
export { sourceNewCustomFieldSchema, type SourceNewCustomField } from "./models/source-new-custom-field.js";
export {
  sourceUclV2SegmentResponseSchema,
  type SourceUclV2SegmentResponse,
} from "./models/source-ucl-v2-segment-response.js";
export { StandardFieldMapping, standardFieldMappingSchema } from "./models/standard-field-mapping.js";
export { Status, statusSchema } from "./models/status.js";
export { successfulResponseSchema, type SuccessfulResponse } from "./models/successful-response.js";
export {
  tokenGrantTypePasswordResponseSchema,
  type TokenGrantTypePasswordResponse,
} from "./models/token-grant-type-password-response.js";
export { Type, typeSchema } from "./models/type.js";
export { TypeExpression, typeExpressionSchema } from "./models/type-expression.js";
export {
  TypeUclV2SegmentRequest,
  typeUclV2SegmentRequestSchema,
} from "./models/type-ucl-v2-segment-request.js";
export {
  uclV2ContactByFieldsRequestSchema,
  type UclV2ContactByFieldsRequest,
} from "./models/ucl-v2-contact-by-fields-request.js";
export {
  uclV2ContactEmailRequestSchema,
  type UclV2ContactEmailRequest,
} from "./models/ucl-v2-contact-email-request.js";
export {
  uclV2ContactEmailsRequestSchema,
  type UclV2ContactEmailsRequest,
} from "./models/ucl-v2-contact-emails-request.js";
export {
  uclV2ContactExternalIdExternalIdRequestSchema,
  type UclV2ContactExternalIdExternalIdRequest,
} from "./models/ucl-v2-contact-external-id-external-id-request.js";
export {
  uclV2ContactIdRequestSchema,
  type UclV2ContactIdRequest,
} from "./models/ucl-v2-contact-id-request.js";
export {
  uclV2ContactIdsRequestSchema,
  type UclV2ContactIdsRequest,
} from "./models/ucl-v2-contact-ids-request.js";
export { uclV2ContactRequestSchema, type UclV2ContactRequest } from "./models/ucl-v2-contact-request.js";
export {
  uclV2ImportContacts400ErrorSchema,
  type UclV2ImportContacts400Error,
} from "./models/ucl-v2-import-contacts400-error.js";
export {
  uclV2ImportContacts400ErrorImportContactsSchema,
  type UclV2ImportContacts400ErrorImportContacts,
} from "./models/ucl-v2-import-contacts400-error-import-contacts.js";
export {
  uclV2ImportContactsRequestSchema,
  type UclV2ImportContactsRequest,
} from "./models/ucl-v2-import-contacts-request.js";
export {
  uclV2ImportContactsResponseSchema,
  type UclV2ImportContactsResponse,
} from "./models/ucl-v2-import-contacts-response.js";
export {
  uclV2ImportDefinitionRequestSchema,
  type UclV2ImportDefinitionRequest,
} from "./models/ucl-v2-import-definition-request.js";
export {
  uclV2ImportDefinitionRequestUpdateAnImportDefinitionSchema,
  type UclV2ImportDefinitionRequestUpdateAnImportDefinition,
} from "./models/ucl-v2-import-definition-request-update-an-import-definition.js";
export {
  uclV2ImportDefinitionResponseSchema,
  type UclV2ImportDefinitionResponse,
} from "./models/ucl-v2-import-definition-response.js";
export {
  uclV2ImportStatusResponseSchema,
  type UclV2ImportStatusResponse,
} from "./models/ucl-v2-import-status-response.js";
export {
  uclV2SchemaFieldRequestSchema,
  type UclV2SchemaFieldRequest,
} from "./models/ucl-v2-schema-field-request.js";
export {
  uclV2SchemaFieldRequestUpdateFielddefinitionSchema,
  type UclV2SchemaFieldRequestUpdateFielddefinition,
} from "./models/ucl-v2-schema-field-request-update-fielddefinition.js";
export {
  uclV2SchemaFieldResponseSchema,
  type UclV2SchemaFieldResponse,
} from "./models/unions/ucl-v2-schema-field-response.js";
export {
  uclV2SegmentContactsRequestSchema,
  type UclV2SegmentContactsRequest,
} from "./models/ucl-v2-segment-contacts-request.js";
export {
  uclV2SegmentContactsRequestRemoveContactsFromDirectSelectSegmentSchema,
  type UclV2SegmentContactsRequestRemoveContactsFromDirectSelectSegment,
} from "./models/ucl-v2-segment-contacts-request-remove-contacts-from-direct-select-segment.js";
export {
  uclV2SegmentExternalIdContactsRequestSchema,
  type UclV2SegmentExternalIdContactsRequest,
} from "./models/ucl-v2-segment-external-id-contacts-request.js";
export { uclV2SegmentRequestSchema, type UclV2SegmentRequest } from "./models/ucl-v2-segment-request.js";
export {
  uclV2SegmentRequestUpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdatedSchema,
  type UclV2SegmentRequestUpdateSegmentIfItsADirectSelectSegmentOnlyTheNameCanBeUpdated,
} from "./models/ucl-v2-segment-request-update-segment-if-its-adirect-select-segment-only-the-name-can-be-updated.js";
export { uclV2SegmentResponseSchema, type UclV2SegmentResponse } from "./models/ucl-v2-segment-response.js";
export {
  uclV2UclV2ImportContactsResponseSchema,
  type UclV2UclV2ImportContactsResponse,
} from "./models/ucl-v2-ucl-v2-import-contacts-response.js";
export {
  updateDatasetRequestDtoSchema,
  type UpdateDatasetRequestDto,
} from "./models/update-dataset-request-dto.js";
export { validationRequestDtoSchema, type ValidationRequestDto } from "./models/validation-request-dto.js";
export { CreateContactMethod, createContactMethodSchema } from "./models/create-contact-method.js";
export { filterSchema, type Filter } from "./models/filter.js";
export { IngestMode, ingestModeSchema } from "./models/ingest-mode.js";
export { UpsertContactPolicy, upsertContactPolicySchema } from "./models/upsert-contact-policy.js";

export {
  CoreError as ActOnError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
