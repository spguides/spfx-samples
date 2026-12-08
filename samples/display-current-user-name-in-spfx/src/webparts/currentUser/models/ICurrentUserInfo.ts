// 1. From this.context.pageContext.user (no API call)
export interface IPageContextUser {
  displayName: string;
  email: string;
  loginName: string;
  isAnonymousGuestUser: boolean;
  isExternalGuestUser: boolean;
}

// 2. From SharePoint REST: _api/web/currentuser (SPHttpClient)
export interface ISharePointUser {
  Id: number;
  Title: string;
  Email: string;
  LoginName: string;
  IsSiteAdmin: boolean;
}

// 3. From Microsoft Graph: /me (MSGraphClientV3, User.Read); empty fields can come back as null
export interface IGraphUser {
  displayName: string;
  jobTitle?: string;
  department?: string;
  officeLocation?: string;
  mail?: string;
  photoUrl?: string; // blob: URL, undefined when the user has no photo
}
