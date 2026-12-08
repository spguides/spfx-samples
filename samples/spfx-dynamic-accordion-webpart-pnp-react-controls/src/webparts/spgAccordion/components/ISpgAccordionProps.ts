import { FaqService } from '../services/FaqService';

export interface ISpgAccordionProps {
  heading: string;
  dataSource: string;      // 'list' or 'static'
  listTitle: string;
  maxItems: number;
  expandFirst: boolean;
  service: FaqService;
}
