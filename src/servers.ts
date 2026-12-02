import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultCustomObjectsServiceCustomDataDatasetApi: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: { baseUrl: s.of(s.defaulted(s.string(), "https://api.actonsoftware.com")) },
  defaultCustomObjectsServiceCustomDataDatasetApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://api.actonsoftware.com/custom-objects")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultCustomObjectsServiceCustomDataDatasetApi: resolveBaseUrl(
      defaultCustomObjectsServiceCustomDataDatasetApiServer(options),
    ),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultCustomObjectsServiceCustomDataDatasetApi: (subPath) => ({
      baseUrl: base.defaultCustomObjectsServiceCustomDataDatasetApi,
      subPath,
    }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return { baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl) };
}

function defaultCustomObjectsServiceCustomDataDatasetApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultCustomObjectsServiceCustomDataDatasetApi.baseUrl.decode(
      options.serverOptions?.defaultCustomObjectsServiceCustomDataDatasetApi?.baseUrl,
    ),
  };
}
