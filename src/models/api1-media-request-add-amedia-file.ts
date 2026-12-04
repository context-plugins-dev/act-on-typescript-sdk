import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1MediaRequestAddAMediaFile = {
  /** Specify a name for the file (Must not contain slashes) */
  name?: string;
  /**
   * Valid media types: zip, doc, docx, xls, xlsx, ppt, pptx, pps, ppsx, txt, vcs, ics, dwg, rfa.
   */
  file?: Uint8Array;
  /** Specify the folder name you would like the media added to */
  foldername?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1MediaRequestAddAMediaFileSchema: Schema<Api1MediaRequestAddAMediaFile> =
  s.object<Api1MediaRequestAddAMediaFile>(
    {
      name: s.optional(s.string()),
      file: s.optional(s.bytes()),
      foldername: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
