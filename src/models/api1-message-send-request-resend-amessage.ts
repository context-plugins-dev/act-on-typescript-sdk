import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1MessageSendRequestResendAMessage = {
  /** Specify the list IDs if you are sending complete lists. (Comma-Separated) */
  sendtoids?: string;
  /** Do you want to suppress duplicates? ("Y","N") */
  issuppressduplicates?: string;
  /**
   * Specify the list IDs of lists you would like to suppress against this send. (Comma-Separated)
   */
  suppressids?: string;
  /** Specify the record IDs if you are sending to specific records. (Comma-Separated) */
  sendtorecids?: string;
  /** Specify when the message should be sent. ("UNIX epoch timestamp") */
  when?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1MessageSendRequestResendAMessageSchema: Schema<Api1MessageSendRequestResendAMessage> =
  s.object<Api1MessageSendRequestResendAMessage>(
    {
      sendtoids: s.optional(s.string()),
      issuppressduplicates: s.optional(s.string()),
      suppressids: s.optional(s.string()),
      sendtorecids: s.optional(s.string()),
      when: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
