import { WebPartContext } from '@microsoft/sp-webpart-base';
import { SPHttpClient, SPHttpClientResponse, MSGraphClientV3 } from '@microsoft/sp-http';
import type { ResponseType } from '@microsoft/microsoft-graph-client';
import { IPageContextUser, ISharePointUser, IGraphUser } from '../models/ICurrentUserInfo';

export class CurrentUserService {
  constructor(private context: WebPartContext) {}

  // 1. Page context: already loaded with the page, so no request and no permission
  public getPageContextUser(): IPageContextUser {
    const user = this.context.pageContext.user;
    return {
      displayName: user.displayName,
      email: user.email,
      loginName: user.loginName,
      isAnonymousGuestUser: user.isAnonymousGuestUser,
      isExternalGuestUser: user.isExternalGuestUser
    };
  }

  // 2. SharePoint REST: SPHttpClient sends the request as the signed-in user
  public async getSharePointUser(): Promise<ISharePointUser> {
    const url: string = this.context.pageContext.web.absoluteUrl +
      '/_api/web/currentuser?$select=Id,Title,Email,LoginName,IsSiteAdmin';
    const response: SPHttpClientResponse =
      await this.context.spHttpClient.get(url, SPHttpClient.configurations.v1);
    if (!response.ok) {
      throw new Error(`SharePoint returned ${response.status} ${response.statusText}`);
    }
    return response.json();
  }

  // 3. Microsoft Graph /me: needs the delegated User.Read permission
  public async getGraphUser(): Promise<IGraphUser> {
    const client: MSGraphClientV3 = await this.context.msGraphClientFactory.getClient('3');
    const me: IGraphUser = await client
      .api('/me')
      .select('displayName,jobTitle,department,officeLocation,mail')
      .get();

    try {
      // 96x96 photo as binary; Graph returns 404 when the user has no photo
      const photo: Blob = await client.api('/me/photos/96x96/$value').responseType('blob' as ResponseType).get();
      me.photoUrl = URL.createObjectURL(photo);
    } catch {
      me.photoUrl = undefined;
    }
    return me;
  }
}
