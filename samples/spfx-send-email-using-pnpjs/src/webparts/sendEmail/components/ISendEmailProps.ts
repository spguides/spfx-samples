import { EmailService } from '../services/EmailService';

export interface ISendEmailProps {
  service: EmailService;
  currentUserEmail: string;
  subjectPrefix: string;
}
