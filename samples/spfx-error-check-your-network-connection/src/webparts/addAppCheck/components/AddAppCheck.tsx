import * as React from 'react';
import styles from './AddAppCheck.module.scss';
import type { IAddAppCheckProps } from './IAddAppCheckProps';
import { escape } from '@microsoft/sp-lodash-subset';

// Tiny web part used to test installing spg-add-app-error on a site.
// If you can see this card on a page, the app was added to the site without errors.
export default class AddAppCheck extends React.Component<IAddAppCheckProps> {
  public render(): React.ReactElement<IAddAppCheckProps> {
    const { description, environmentMessage, userDisplayName } = this.props;

    return (
      <section className={styles.addAppCheck}>
        <h2>spg-add-app-error is installed</h2>
        <p>Hello {escape(userDisplayName)}, this web part loaded from the app you added to this site.</p>
        <p>{environmentMessage}</p>
        <p>Note: <strong>{escape(description)}</strong></p>
      </section>
    );
  }
}
