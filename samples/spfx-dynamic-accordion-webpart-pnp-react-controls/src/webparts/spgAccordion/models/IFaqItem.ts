export interface IFaqItem {
  Id: number;
  Title: string;      // the question
  Answer: string;     // multiple lines of text (plain text)
  Category: string;   // choice column
  SortOrder: number;
}
