import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Include to select one of the standard contact fields */
export const StandardFieldMapping = {
  Email: "EMAIL",
  FirstName: "FIRST_NAME",
  MiddleName: "MIDDLE_NAME",
  LastName: "LAST_NAME",
  Company: "COMPANY",
  Title: "TITLE",
  Department: "DEPARTMENT",
  BusinessStreet: "BUSINESS_STREET",
  BusinessCity: "BUSINESS_CITY",
  BusinessState: "BUSINESS_STATE",
  BusinessZip: "BUSINESS_ZIP",
  BusinessCountry: "BUSINESS_COUNTRY",
  PersonalStreet: "PERSONAL_STREET",
  PersonalCity: "PERSONAL_CITY",
  PersonalState: "PERSONAL_STATE",
  PersonalZip: "PERSONAL_ZIP",
  PersonalCountry: "PERSONAL_COUNTRY",
  BusinessPhone: "BUSINESS_PHONE",
  BusinessFax: "BUSINESS_FAX",
  HomePhone: "HOME_PHONE",
  MobilePhone: "MOBILE_PHONE",
  BusinessWebsite: "BUSINESS_WEBSITE",
  PersonalWebsite: "PERSONAL_WEBSITE",
  Picture: "PICTURE",
  Timezone: "TIMEZONE",
  DateOfBirth: "DATE_OF_BIRTH",
} as const;
export type StandardFieldMapping =
  | (typeof StandardFieldMapping)[keyof typeof StandardFieldMapping]
  | (string & {});

export const standardFieldMappingSchema: EnumSchema<StandardFieldMapping> =
  s.enumOf<StandardFieldMapping>(StandardFieldMapping);
