import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Account } from "./resources/account.js";
import { Campaigns } from "./resources/campaigns.js";
import { CustomDataDatasetApi } from "./resources/custom-data-dataset-api.js";
import { CustomDataQueryApi } from "./resources/custom-data-query-api.js";
import { CustomDataSchemaApi } from "./resources/custom-data-schema-api.js";
import { CustomEvents } from "./resources/custom-events.js";
import { Ete } from "./resources/ete.js";
import { Footer } from "./resources/footer.js";
import { Form } from "./resources/form.js";
import { Header } from "./resources/header.js";
import { Image } from "./resources/image.js";
import { List } from "./resources/list.js";
import { Logo } from "./resources/logo.js";
import { Media } from "./resources/media.js";
import { Medialink } from "./resources/medialink.js";
import { Message } from "./resources/message.js";
import { Page } from "./resources/page.js";
import { Program } from "./resources/program.js";
import { Seokeywords } from "./resources/seokeywords.js";
import { Seoreport } from "./resources/seoreport.js";
import { Subscription } from "./resources/subscription.js";
import { Token } from "./resources/token.js";
import { Ucl } from "./resources/ucl.js";
import { User } from "./resources/user.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * API to manage and import custom objects
 */
export class ActOnClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #account?: Account;
  #campaigns?: Campaigns;
  #customDataDatasetApi?: CustomDataDatasetApi;
  #customDataQueryApi?: CustomDataQueryApi;
  #customDataSchemaApi?: CustomDataSchemaApi;
  #customEvents?: CustomEvents;
  #ete?: Ete;
  #footer?: Footer;
  #form?: Form;
  #header?: Header;
  #image?: Image;
  #list?: List;
  #logo?: Logo;
  #media?: Media;
  #medialink?: Medialink;
  #message?: Message;
  #page?: Page;
  #program?: Program;
  #seokeywords?: Seokeywords;
  #seoreport?: Seoreport;
  #subscription?: Subscription;
  #token?: Token;
  #ucl?: Ucl;
  #user?: User;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "ACT_ON_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "ActOnClient/2.0.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "2.0.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get account(): Account {
    return (this.#account ??= new Account(this.#rawClient, this.#servers, this.#auth));
  }

  get campaigns(): Campaigns {
    return (this.#campaigns ??= new Campaigns(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Custom Data Dataset API
   */
  get customDataDatasetApi(): CustomDataDatasetApi {
    return (this.#customDataDatasetApi ??= new CustomDataDatasetApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Custom Data Query API
   */
  get customDataQueryApi(): CustomDataQueryApi {
    return (this.#customDataQueryApi ??= new CustomDataQueryApi(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Custom Data Schema API
   */
  get customDataSchemaApi(): CustomDataSchemaApi {
    return (this.#customDataSchemaApi ??= new CustomDataSchemaApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get customEvents(): CustomEvents {
    return (this.#customEvents ??= new CustomEvents(this.#rawClient, this.#servers, this.#auth));
  }

  get ete(): Ete {
    return (this.#ete ??= new Ete(this.#rawClient, this.#servers, this.#auth));
  }

  get footer(): Footer {
    return (this.#footer ??= new Footer(this.#rawClient, this.#servers, this.#auth));
  }

  get form(): Form {
    return (this.#form ??= new Form(this.#rawClient, this.#servers, this.#auth));
  }

  get header(): Header {
    return (this.#header ??= new Header(this.#rawClient, this.#servers, this.#auth));
  }

  get image(): Image {
    return (this.#image ??= new Image(this.#rawClient, this.#servers, this.#auth));
  }

  get list(): List {
    return (this.#list ??= new List(this.#rawClient, this.#servers, this.#auth));
  }

  get logo(): Logo {
    return (this.#logo ??= new Logo(this.#rawClient, this.#servers, this.#auth));
  }

  get media(): Media {
    return (this.#media ??= new Media(this.#rawClient, this.#servers, this.#auth));
  }

  get medialink(): Medialink {
    return (this.#medialink ??= new Medialink(this.#rawClient, this.#servers, this.#auth));
  }

  get message(): Message {
    return (this.#message ??= new Message(this.#rawClient, this.#servers, this.#auth));
  }

  get page(): Page {
    return (this.#page ??= new Page(this.#rawClient, this.#servers, this.#auth));
  }

  get program(): Program {
    return (this.#program ??= new Program(this.#rawClient, this.#servers, this.#auth));
  }

  get seokeywords(): Seokeywords {
    return (this.#seokeywords ??= new Seokeywords(this.#rawClient, this.#servers, this.#auth));
  }

  get seoreport(): Seoreport {
    return (this.#seoreport ??= new Seoreport(this.#rawClient, this.#servers, this.#auth));
  }

  get subscription(): Subscription {
    return (this.#subscription ??= new Subscription(this.#rawClient, this.#servers, this.#auth));
  }

  get token(): Token {
    return (this.#token ??= new Token(this.#rawClient, this.#servers, this.#auth));
  }

  get ucl(): Ucl {
    return (this.#ucl ??= new Ucl(this.#rawClient, this.#servers, this.#auth));
  }

  get user(): User {
    return (this.#user ??= new User(this.#rawClient, this.#servers, this.#auth));
  }
}
