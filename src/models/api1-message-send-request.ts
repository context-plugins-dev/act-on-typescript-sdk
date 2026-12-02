import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1MessageSendRequest = {
  /** Specify Message Title */
  title?: string;
  /** Is this a custom message? ("Y","N") */
  iscustom?: string;
  /** Specify the verified sender email address. */
  senderemail?: string;
  /** Specify the verified sender name. */
  sendername?: string;
  /** Are you sending a text-only message? ("Y","N") */
  istextonly?: string;
  /** Are you sending a transactional message? ("Y","N") */
  istransactional?: string;
  /** Do you want to suppress duplicates? ("Y","N") */
  issuppressduplicates?: string;
  /** Specify the list IDs if you are sending complete lists. (Comma-Separated) */
  sendtoids?: string;
  /**
   * Specify the list IDs of lists you would like to suppress against this send. (Comma-Separated)
   */
  suppressids?: string;
  /** Specify the record IDs if you are sending to specific records. (Comma-Separated) */
  sendtorecids?: string;
  /** Specify when the message should be sent. ("UNIX epoch timestamp") */
  when?: string;
  /** If custom, specify a subject for the message. */
  subject?: string;
  /** If custom, specify the HTML for the message. */
  htmlbody?: string;
  /** If custom, specify the TEXT body for the message. */
  textbody?: string;
  /** If custom, specify the header ID for the message. */
  headerid?: string;
  /** If custom, specify the footer ID for the message. */
  footerid?: string;
  /** Specify the category ID of the subscription category to use for the message. */
  categoryid?: string;
  /** If custom, specify the logo ID for the message. */
  logoid?: string;
  /**
   * If sending over time specify the time when you want the message end. ("UNIX epoch timestamp")
   */
  whenend?: string;
  /** If sending in the recipients time set the fallback timezone if no timezone is present. */
  timezone?: string;
  /** If sending to a CRM list do you want to send a CRM note? ("true","false") */
  createcrmmsgsentnotes?: string;
  /** Specify the verified reply-to email address */
  replytoemail?: string;
  /** Specify the verified reply-to name */
  replytoname?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1MessageSendRequestSchema: Schema<Api1MessageSendRequest> = s.object<Api1MessageSendRequest>(
  {
    title: s.optional(s.string()),
    iscustom: s.optional(s.string()),
    senderemail: s.optional(s.string()),
    sendername: s.optional(s.string()),
    istextonly: s.optional(s.string()),
    istransactional: s.optional(s.string()),
    issuppressduplicates: s.optional(s.string()),
    sendtoids: s.optional(s.string()),
    suppressids: s.optional(s.string()),
    sendtorecids: s.optional(s.string()),
    when: s.optional(s.string()),
    subject: s.optional(s.string()),
    htmlbody: s.optional(s.string()),
    textbody: s.optional(s.string()),
    headerid: s.optional(s.string()),
    footerid: s.optional(s.string()),
    categoryid: s.optional(s.string()),
    logoid: s.optional(s.string()),
    whenend: s.optional(s.string()),
    timezone: s.optional(s.string()),
    createcrmmsgsentnotes: s.optional(s.string()),
    replytoemail: s.optional(s.string()),
    replytoname: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
