import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1MessageRequest = {
  /** draft or template */
  type?: string;
  /** Specify a subject for the message. */
  subject?: string;
  /** Specify the title of the message. */
  title?: string;
  /** Specify the HTML for the message. */
  htmlbody?: string;
  /** Specify the TEXT body for the message. */
  textbody?: string;
  /** Specify the folder name to store the message. */
  foldername?: string;
  /** Specify the verified sender name. */
  sendername?: string;
  /** Specify the verified sender email address */
  senderemail?: string;
  /** Specify the header ID for the message. */
  headerid?: string;
  /** Specify the footer ID for the message. */
  footerid?: string;
  /** Specify the logo ID for the message. */
  logoid?: string;
  /** Specifies whether the template should be created with new or legacy composer */
  isnewcomposer?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1MessageRequestSchema: Schema<Api1MessageRequest> = s.object<Api1MessageRequest>(
  {
    type: s.optional(s.string()),
    subject: s.optional(s.string()),
    title: s.optional(s.string()),
    htmlbody: s.optional(s.string()),
    textbody: s.optional(s.string()),
    foldername: s.optional(s.string()),
    sendername: s.optional(s.string()),
    senderemail: s.optional(s.string()),
    headerid: s.optional(s.string()),
    footerid: s.optional(s.string()),
    logoid: s.optional(s.string()),
    isnewcomposer: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
