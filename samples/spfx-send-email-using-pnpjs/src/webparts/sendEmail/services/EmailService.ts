import { WebPartContext } from '@microsoft/sp-webpart-base';
import { MSGraphClientV3 } from '@microsoft/sp-http';
import { spfi, SPFI, SPFx } from '@pnp/sp';
import '@pnp/sp/webs';
import '@pnp/sp/sputilities';
import { IEmailProperties } from '@pnp/sp/sputilities';
import { IEmailMessage, ISendResult } from '../models/IEmailMessage';

export class EmailService {
  private _sp: SPFI;
  private _context: WebPartContext;

  constructor(context: WebPartContext) {
    this._context = context;
    // One PnPjs instance for the whole web part, created once.
    this._sp = spfi().using(SPFx(context));
  }

  // Method 1: SharePoint's SP.Utilities.Utility.SendEmail through PnPjs.
  public async sendWithPnP(msg: IEmailMessage): Promise<ISendResult> {
    const props: IEmailProperties = {
      To: msg.to,
      Subject: msg.subject,
      Body: msg.body,
      AdditionalHeaders: { 'content-type': 'text/html' }
    };
    try {
      await this._sp.utility.sendEmail(props);
      return { ok: true, text: 'SharePoint accepted the request (SP.Utilities.Utility.SendEmail).' };
    } catch (e) {
      return { ok: false, text: await this._spError(e) };
    }
  }

  // Method 2: Microsoft Graph POST /me/sendMail (needs the Mail.Send delegated permission).
  public async sendWithGraph(msg: IEmailMessage): Promise<ISendResult> {
    const mail = {
      message: {
        subject: msg.subject,
        body: { contentType: 'HTML', content: msg.body },
        toRecipients: msg.to.map(address => ({ emailAddress: { address } }))
      },
      saveToSentItems: true
    };
    try {
      const client: MSGraphClientV3 = await this._context.msGraphClientFactory.getClient('3');
      await client.api('/me/sendMail').version('v1.0').post(mail);
      return { ok: true, text: 'Microsoft Graph returned 202 Accepted. Check your Sent Items folder.' };
    } catch (e) {
      const err = e as { statusCode?: number; code?: string; message?: string };
      return { ok: false, text: `${err.statusCode ?? ''} ${err.code ?? ''}: ${err.message ?? String(e)}`.trim() };
    }
  }

  // Turns a PnPjs HttpRequestError into SharePoint's own message text.
  private async _spError(e: unknown): Promise<string> {
    const err = e as { isHttpRequestError?: boolean; response?: Response; status?: number; message?: string };
    if (err.isHttpRequestError && err.response) {
      try {
        const json = await err.response.clone().json();
        const m = json?.['odata.error']?.message?.value ?? json?.error?.message?.value ?? json?.error?.message;
        if (m) { return `${err.status}: ${m}`; }
      } catch {
        // the body was not JSON; fall back to the PnPjs message
      }
    }
    return err.message ?? String(e);
  }
}
