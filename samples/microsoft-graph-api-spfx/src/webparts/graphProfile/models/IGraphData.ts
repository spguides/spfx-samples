// Shapes the web part shows. Graph returns more fields; we $select only these.
export interface IUserProfile {
  displayName: string;
  jobTitle?: string;
  mail?: string;
  officeLocation?: string;
  userPrincipalName: string;
}

export interface ISiteInfo {
  displayName: string;
  webUrl: string;
}

export interface ISiteList {
  id: string;
  displayName: string;
  template: string;
  lastModified: string;
  webUrl: string;
}

export type ProfileSource = 'msgraph' | 'pnp';
