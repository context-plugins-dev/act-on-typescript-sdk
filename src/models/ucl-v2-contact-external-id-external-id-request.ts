import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UclV2ContactExternalIdExternalIdRequest = {
  /** The contact's Act-On primary score */
  actonPrimaryScore?: string;
  /** The contact's business city */
  businessCity?: string;
  /** The contact's business country */
  businessCountry?: string;
  /** The contact's business fax number */
  businessFax?: string;
  /** The contact's business phone number */
  businessPhone?: string;
  /** The contact's business state */
  businessState?: string;
  /** The contact's business street address */
  businessStreet?: string;
  /** The contact's business website */
  businessWebsite?: string;
  /** The contact's business zip code */
  businessZip?: string;
  /** The contact's company name */
  company?: string;
  /** The contact's created date */
  createdDate?: string;
  customFields?: Record<string, unknown>;
  /** The contact's Act-On date of birth in format YYY-MM-DD */
  dateOfBirth?: string;
  /** The contact's department */
  department?: string;
  /** The contact's email address */
  email?: string;
  /** The external system id of the contact */
  externalId?: string;
  /** The contact's first name */
  firstName?: string;
  /** The contact's home phone number */
  homePhone?: string;
  /** The Act-On contacts id of the contact */
  id?: string;
  /** The contact's last name */
  lastName?: string;
  /** The legacy record id of the contact */
  legacyRecordId?: string;
  /** The contact's middle name */
  middleName?: string;
  /** The contact's mobile phone number */
  mobilePhone?: string;
  /** The object type of the contact in an external system */
  objectType?: string;
  /** The contact's personal city */
  personalCity?: string;
  /** The contact's personal country */
  personalCountry?: string;
  /** The contact's personal state */
  personalState?: string;
  /** The contact's personal street address */
  personalStreet?: string;
  /** The contact's personal website */
  personalWebsite?: string;
  /** The contact's personal zip code */
  personalZip?: string;
  /** A URL to the contact's picture */
  picture?: string;
  /** The contact's timezone */
  timezone?: string;
  /** The contact's job title */
  title?: string;
  /** The contact's updated date */
  updatedDate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uclV2ContactExternalIdExternalIdRequestSchema: Schema<UclV2ContactExternalIdExternalIdRequest> =
  s.object<UclV2ContactExternalIdExternalIdRequest>(
    {
      actonPrimaryScore: s.optional(s.string()),
      businessCity: s.optional(s.string()),
      businessCountry: s.optional(s.string()),
      businessFax: s.optional(s.string()),
      businessPhone: s.optional(s.string()),
      businessState: s.optional(s.string()),
      businessStreet: s.optional(s.string()),
      businessWebsite: s.optional(s.string()),
      businessZip: s.optional(s.string()),
      company: s.optional(s.string()),
      createdDate: s.optional(s.string()),
      customFields: s.optional(s.record(s.string(), s.unknown())),
      dateOfBirth: s.optional(s.string()),
      department: s.optional(s.string()),
      email: s.optional(s.string()),
      externalId: s.optional(s.string()),
      firstName: s.optional(s.string()),
      homePhone: s.optional(s.string()),
      id: s.optional(s.string()),
      lastName: s.optional(s.string()),
      legacyRecordId: s.optional(s.string()),
      middleName: s.optional(s.string()),
      mobilePhone: s.optional(s.string()),
      objectType: s.optional(s.string()),
      personalCity: s.optional(s.string()),
      personalCountry: s.optional(s.string()),
      personalState: s.optional(s.string()),
      personalStreet: s.optional(s.string()),
      personalWebsite: s.optional(s.string()),
      personalZip: s.optional(s.string()),
      picture: s.optional(s.string()),
      timezone: s.optional(s.string()),
      title: s.optional(s.string()),
      updatedDate: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
