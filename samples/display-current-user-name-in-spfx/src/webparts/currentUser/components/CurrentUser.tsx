import * as React from 'react';
import { Persona, PersonaSize, MessageBar, MessageBarType, Spinner } from '@fluentui/react';
import styles from './CurrentUser.module.scss';
import { ICurrentUserProps } from './ICurrentUserProps';
import { ISharePointUser, IGraphUser } from '../models/ICurrentUserInfo';

const Row: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <tr><th>{label}</th><td>{value || '-'}</td></tr>
);

const CurrentUser: React.FC<ICurrentUserProps> = ({ service, showGraph }) => {
  // 1. Page context: available immediately, no loading state needed
  const pageUser = service.getPageContextUser();

  const [spUser, setSpUser] = React.useState<ISharePointUser | undefined>();
  const [graphUser, setGraphUser] = React.useState<IGraphUser | undefined>();
  const [spError, setSpError] = React.useState<string>('');
  const [graphError, setGraphError] = React.useState<string>('');

  React.useEffect(() => {
    // 2. SharePoint REST
    service.getSharePointUser().then(setSpUser).catch((e: Error) => setSpError(e.message));
    // 3. Microsoft Graph
    if (showGraph) {
      service.getGraphUser().then(setGraphUser).catch((e: Error) => setGraphError(e.message));
    }
  }, [service, showGraph]);

  // Release the photo blob URL when the web part goes away
  React.useEffect(() => () => {
    if (graphUser?.photoUrl) URL.revokeObjectURL(graphUser.photoUrl);
  }, [graphUser]);

  return (
    <section className={styles.currentUser}>
      <Persona
        text={`Welcome, ${pageUser.displayName}!`}
        secondaryText={graphUser?.jobTitle}
        tertiaryText={graphUser?.officeLocation}
        imageUrl={graphUser?.photoUrl}
        size={PersonaSize.size72}
      />

      <h3>1. this.context.pageContext.user (no API call)</h3>
      <table className={styles.details}><tbody>
        <Row label="displayName" value={pageUser.displayName} />
        <Row label="email" value={pageUser.email} />
        <Row label="loginName" value={pageUser.loginName} />
        <Row label="isAnonymousGuestUser" value={String(pageUser.isAnonymousGuestUser)} />
        <Row label="isExternalGuestUser" value={String(pageUser.isExternalGuestUser)} />
      </tbody></table>

      <h3>2. SPHttpClient: _api/web/currentuser</h3>
      {spError && <MessageBar messageBarType={MessageBarType.error}>{spError}</MessageBar>}
      {!spUser && !spError && <Spinner label="Loading SharePoint user..." />}
      {spUser && (
        <table className={styles.details}><tbody>
          <Row label="Id" value={String(spUser.Id)} />
          <Row label="Title" value={spUser.Title} />
          <Row label="Email" value={spUser.Email} />
          <Row label="IsSiteAdmin" value={String(spUser.IsSiteAdmin)} />
        </tbody></table>
      )}

      {showGraph && <h3>3. Microsoft Graph: /me (User.Read)</h3>}
      {graphError && <MessageBar messageBarType={MessageBarType.error}>{graphError}</MessageBar>}
      {showGraph && !graphUser && !graphError && <Spinner label="Loading Microsoft Graph profile..." />}
      {graphUser && (
        <table className={styles.details}><tbody>
          <Row label="jobTitle" value={graphUser.jobTitle ?? ''} />
          <Row label="department" value={graphUser.department ?? ''} />
          <Row label="officeLocation" value={graphUser.officeLocation ?? ''} />
          <Row label="photo" value={graphUser.photoUrl ? 'Loaded (96x96)' : 'No photo'} />
        </tbody></table>
      )}
    </section>
  );
};

export default CurrentUser;
