export interface IEmployee {
  id: number;
  name: string;
  jobTitle: string;
  department: string;
  office: string;
}

export const EMPLOYEES: IEmployee[] = [
  { id: 1, name: 'Megan Bowen', jobTitle: 'Marketing Manager', department: 'Marketing', office: 'Seattle, WA' },
  { id: 2, name: 'Alex Wilber', jobTitle: 'Sales Specialist', department: 'Sales', office: 'Chicago, IL' },
  { id: 3, name: 'Adele Vance', jobTitle: 'Retail Manager', department: 'Retail', office: 'Austin, TX' }
];
