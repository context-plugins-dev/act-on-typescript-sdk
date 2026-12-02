import type { ClientOptions } from "./client-options.js";
import type { AuthScheme } from "./core/api-request.js";
import { apiKeyHeaderAuth, bearerAuth } from "./core/auth/schemes.js";
import { environmentVariable } from "./core/runtime-environment.js";

export type AuthSchemes = {
  readonly sec0: AuthScheme;
  readonly bearerAuth: AuthScheme;
};

export function buildAuthSchemes(options: ClientOptions): AuthSchemes {
  return {
    sec0: apiKeyHeaderAuth("sec0", {
      name: "Authorization",
      secret: options.sec0 ?? environmentVariable("ACT_ON_SEC0"),
    }),
    bearerAuth: bearerAuth("bearerAuth", options.bearerAuth ?? environmentVariable("ACT_ON_BEARER_AUTH")),
  };
}
