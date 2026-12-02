import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1MessageReportResponse = {
  status?: string;
  /** @default 0 */
  sent?: number;
  /** @default 0 */
  delivered?: number;
  /** @default 0 */
  bounced?: number;
  /** @default 0 */
  hardBounced?: number;
  /** @default 0 */
  softBounced?: number;
  opened?: number[];
  effectiveopened?: number[];
  clicked?: number[];
  notsent?: number[];
  /** @default 0 */
  notopened?: number;
  /** @default 0 */
  optout?: number;
  /** @default 0 */
  spam?: number;
  lastOpen?: string;
  lastClick?: string;
  /** @default 0 */
  lastOpenTs?: number;
  /** @default 0 */
  lastClickTs?: number;
  /** @default 0 */
  rebroadcast?: number;
  /** @default 0 */
  rebroadcastClick?: number;
  msgId?: string;
  subject?: string;
  title?: string;
  sentto?: string[];
  suppressedon?: Record<string, unknown>[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1MessageReportResponseSchema: Schema<Api1MessageReportResponse> =
  s.object<Api1MessageReportResponse>(
    {
      status: s.optional(s.string()),
      sent: s.defaulted(s.int(), 0),
      delivered: s.defaulted(s.int(), 0),
      bounced: s.defaulted(s.int(), 0),
      hardBounced: s.defaulted(s.int(), 0),
      softBounced: s.defaulted(s.int(), 0),
      opened: s.optional(s.array(s.int())),
      effectiveopened: s.optional(s.array(s.int())),
      clicked: s.optional(s.array(s.int())),
      notsent: s.optional(s.array(s.int())),
      notopened: s.defaulted(s.int(), 0),
      optout: s.defaulted(s.int(), 0),
      spam: s.defaulted(s.int(), 0),
      lastOpen: s.optional(s.string()),
      lastClick: s.optional(s.string()),
      lastOpenTs: s.defaulted(s.int(), 0),
      lastClickTs: s.defaulted(s.int(), 0),
      rebroadcast: s.defaulted(s.int(), 0),
      rebroadcastClick: s.defaulted(s.int(), 0),
      msgId: s.optional(s.string()),
      subject: s.optional(s.string()),
      title: s.optional(s.string()),
      sentto: s.optional(s.array(s.string())),
      suppressedon: s.optional(s.array(s.record(s.string(), s.unknown()))),
      _keysMap: {
        lastOpenTs: "lastOpenTS",
        lastClickTs: "lastClickTS",
      },
    },
    { additionalProperties: s.json() },
  );
