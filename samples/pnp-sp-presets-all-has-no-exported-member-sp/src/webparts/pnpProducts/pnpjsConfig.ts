import { WebPartContext } from "@microsoft/sp-webpart-base";
import { spfi, SPFI, SPFx } from "@pnp/sp";
import { LogLevel, PnPLogging } from "@pnp/logging";
// Selective imports: attach only the parts of PnPjs this solution uses
import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";

let _sp: SPFI | undefined = undefined;

export const getSP = (context?: WebPartContext): SPFI => {
  if (context !== undefined) {
    // Runs once, from onInit: binds PnPjs to the web part's context
    _sp = spfi().using(SPFx(context)).using(PnPLogging(LogLevel.Warning));
  }
  if (_sp === undefined) {
    throw new Error("Call getSP(this.context) in onInit before using PnPjs.");
  }
  return _sp;
};
