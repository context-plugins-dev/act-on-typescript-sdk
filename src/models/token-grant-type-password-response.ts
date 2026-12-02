import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TokenGrantTypePasswordResponse = {
  accessToken?: string;
  refreshToken?: string;
  scope?: string;
  tokenType?: string;
  /** @default 0 */
  expiresIn?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tokenGrantTypePasswordResponseSchema: Schema<TokenGrantTypePasswordResponse> =
  s.object<TokenGrantTypePasswordResponse>(
    {
      accessToken: s.optional(s.string()),
      refreshToken: s.optional(s.string()),
      scope: s.optional(s.string()),
      tokenType: s.optional(s.string()),
      expiresIn: s.defaulted(s.int(), 0),
      _keysMap: {
        accessToken: "access_token",
        refreshToken: "refresh_token",
        tokenType: "token_type",
        expiresIn: "expires_in",
      },
    },
    { additionalProperties: s.json() },
  );
