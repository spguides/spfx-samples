import { SPFI } from "@pnp/sp";
import { getSP } from "../pnpjsConfig";
import { IProduct } from "../models/IProduct";

export class ProductService {
  private readonly _sp: SPFI;

  constructor(private readonly _listTitle: string) {
    this._sp = getSP(); // the instance created in onInit
  }

  public async getWebTitle(): Promise<string> {
    const web = await this._sp.web.select("Title")();
    return web.Title;
  }

  public async getProducts(): Promise<IProduct[]> {
    return this._sp.web.lists
      .getByTitle(this._listTitle)
      .items.select("Id", "Title", "Modified")
      .orderBy("Title")();
  }
}
