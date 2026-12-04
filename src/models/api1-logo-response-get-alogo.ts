import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1LogoResponseGetALogo = {
  urlStr?: string;
  urlStrTs?: string;
  altTxt?: string;
  toolTip?: string;
  targetUrl?: string;
  id?: string;
  title?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1LogoResponseGetALogoSchema: Schema<Api1LogoResponseGetALogo> =
  s.object<Api1LogoResponseGetALogo>(
    {
      urlStr: s.optional(s.string()),
      urlStrTs: s.optional(s.string()),
      altTxt: s.optional(s.string()),
      toolTip: s.optional(s.string()),
      targetUrl: s.optional(s.string()),
      id: s.optional(s.string()),
      title: s.optional(s.string()),
      _keysMap: {
        urlStr: "url_str",
        urlStrTs: "url_str_ts",
        altTxt: "alt_txt",
        toolTip: "tool_tip",
        targetUrl: "target_url",
      },
    },
    { additionalProperties: s.json() },
  );
