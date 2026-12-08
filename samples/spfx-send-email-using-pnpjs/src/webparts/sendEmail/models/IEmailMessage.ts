// What the form collects. One shape for both send methods.
export interface IEmailMessage {
  to: string[];
  subject: string;
  body: string;
}

export type SendMethod = 'pnpjs' | 'graph';

export interface ISendResult {
  ok: boolean;
  text: string;
}
