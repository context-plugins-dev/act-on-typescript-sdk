import type { SecretProvider } from "./core/auth/credentials.js";
import type { CoreClientOptions } from "./core/client-options.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /** Unset, it is read from `ACT_ON_SEC0`. */
  readonly sec0?: SecretProvider | undefined;
  /** Unset, it is read from `ACT_ON_BEARER_AUTH`. */
  readonly bearerAuth?: SecretProvider | undefined;
};

type ServerOptions = {
  readonly serverOptions?: {
    /** Generated server url */
    default?: {
      baseUrl?: string;
    };
    /** Generated server url */
    defaultCustomObjectsServiceCustomDataDatasetApi?: {
      baseUrl?: string;
    };
  };
};
