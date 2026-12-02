import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Msgresult = {
  name?: string;
  msgId?: string;
  msgType?: string;
  timeStamp?: string;
  timeWhen?: string;
  senderName?: string;
  senderId?: string;
  isTextOnly?: string;
  senderEmail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const msgresultSchema: Schema<Msgresult> = s.object<Msgresult>(
  {
    name: s.optional(s.string()),
    msgId: s.optional(s.string()),
    msgType: s.optional(s.string()),
    timeStamp: s.optional(s.string()),
    timeWhen: s.optional(s.string()),
    senderName: s.optional(s.string()),
    senderId: s.optional(s.string()),
    isTextOnly: s.optional(s.string()),
    senderEmail: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
