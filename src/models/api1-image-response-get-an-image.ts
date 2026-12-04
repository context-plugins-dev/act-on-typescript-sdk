import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Api1ImageResponseGetAnImage = {
  id?: string;
  imageUrl?: string;
  thumbUrl?: string;
  /** @default 0 */
  size?: number;
  /** @default 0 */
  lastModified?: number;
  /** @default 0 */
  creationTime?: number;
  displayName?: string;
  folderName?: string;
  /** @default 0 */
  version?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const api1ImageResponseGetAnImageSchema: Schema<Api1ImageResponseGetAnImage> =
  s.object<Api1ImageResponseGetAnImage>(
    {
      id: s.optional(s.string()),
      imageUrl: s.optional(s.string()),
      thumbUrl: s.optional(s.string()),
      size: s.defaulted(s.int(), 0),
      lastModified: s.defaulted(s.int(), 0),
      creationTime: s.defaulted(s.int(), 0),
      displayName: s.optional(s.string()),
      folderName: s.optional(s.string()),
      version: s.defaulted(s.int(), 0),
      _keysMap: {
        imageUrl: "image_url",
        thumbUrl: "thumb_url",
        lastModified: "last_modified",
        creationTime: "creation_time",
        displayName: "display_name",
        folderName: "folder_name",
      },
    },
    { additionalProperties: s.json() },
  );
