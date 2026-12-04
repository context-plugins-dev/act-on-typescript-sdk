import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1MessageRequestUpdateTemplateOrDraftMessage = {
  /** Specify a subject for the message. */
  subject?: string;
  /** Specify the title of the message. */
  title?: string;
  /** Specify the HTML for the message. */
  htmlbody?: string;
  /** Specify the TEXT body for the message. */
  textbody?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1MessageRequestUpdateTemplateOrDraftMessageSchema: Schema<Api1MessageRequestUpdateTemplateOrDraftMessage> =
  s.object<Api1MessageRequestUpdateTemplateOrDraftMessage>(
    {
      subject: s.optional(s.string()),
      title: s.optional(s.string()),
      htmlbody: s.optional(s.string()),
      textbody: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
