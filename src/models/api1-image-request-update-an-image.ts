import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1ImageRequestUpdateAnImage = {
  /**
   * Specify the folder name you would like the image added. If the image does not exist in the
   * specified folder a new image will be uploaded to the specified folder.
   */
  foldername?: string;
  file?: Uint8Array;
  /** Do you want to ignore the foldername parameter? ("Y") */
  ignorefolder?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1ImageRequestUpdateAnImageSchema: Schema<Api1ImageRequestUpdateAnImage> =
  s.object<Api1ImageRequestUpdateAnImage>(
    {
      foldername: s.optional(s.string()),
      file: s.optional(s.bytes()),
      ignorefolder: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
