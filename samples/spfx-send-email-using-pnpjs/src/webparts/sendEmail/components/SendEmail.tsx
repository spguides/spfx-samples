import * as React from 'react';
import {
  TextField, PrimaryButton, ChoiceGroup, IChoiceGroupOption,
  MessageBar, MessageBarType, Spinner, SpinnerSize, Stack
} from '@fluentui/react';
import styles from './SendEmail.module.scss';
import { ISendEmailProps } from './ISendEmailProps';
import { SendMethod, ISendResult } from '../models/IEmailMessage';

const methods: IChoiceGroupOption[] = [
  { key: 'graph', text: 'Microsoft Graph (/me/sendMail)' },
  { key: 'pnpjs', text: 'PnPjs sendEmail (SharePoint SendEmail API)' }
];

const SendEmail: React.FC<ISendEmailProps> = ({ service, currentUserEmail, subjectPrefix }) => {
  const [to, setTo] = React.useState<string>(currentUserEmail);
  const [subject, setSubject] = React.useState<string>(`${subjectPrefix} Test email from SPFx`);
  const [body, setBody] = React.useState<string>('Hello,<br/>This email was sent from an SPFx web part.');
  const [method, setMethod] = React.useState<SendMethod>('graph');
  const [busy, setBusy] = React.useState<boolean>(false);
  const [result, setResult] = React.useState<ISendResult | undefined>(undefined);

  const recipients = to.split(/[;,]/).map(s => s.trim()).filter(s => s.length > 0);
  const canSend = recipients.length > 0 && subject.trim().length > 0 && !busy;

  const send = async (): Promise<void> => {
    setBusy(true);
    setResult(undefined);
    const msg = { to: recipients, subject: subject.trim(), body };
    const r = method === 'pnpjs' ? await service.sendWithPnP(msg) : await service.sendWithGraph(msg);
    setResult(r);
    setBusy(false);
  };

  return (
    <section className={styles.sendEmail}>
      <h2 className={styles.title}>Send an email</h2>
      <Stack tokens={{ childrenGap: 12 }}>
        <TextField label="To" required value={to} onChange={(_, v) => setTo(v || '')}
          description="Separate several addresses with a semicolon." />
        <TextField label="Subject" required value={subject} onChange={(_, v) => setSubject(v || '')} />
        <TextField label="Body (HTML allowed)" multiline rows={5} value={body} onChange={(_, v) => setBody(v || '')} />
        <ChoiceGroup label="Send with" options={methods} selectedKey={method}
          onChange={(_, o) => o && setMethod(o.key as SendMethod)} />
        <Stack horizontal tokens={{ childrenGap: 12 }} verticalAlign="center">
          <PrimaryButton text="Send email" iconProps={{ iconName: 'Send' }} disabled={!canSend} onClick={send} />
          {busy && <Spinner size={SpinnerSize.small} label="Sending..." labelPosition="right" />}
        </Stack>
        {result && (
          <MessageBar messageBarType={result.ok ? MessageBarType.success : MessageBarType.error} isMultiline>
            {result.text}
          </MessageBar>
        )}
      </Stack>
    </section>
  );
};

export default SendEmail;
