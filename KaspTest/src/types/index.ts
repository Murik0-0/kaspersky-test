export interface User {
  id: number;
  name: string;
  email: string;
  group: string;
  phone: string;
}

export interface Group {
  id: number;
  name: string;
  description: string;
}

export type SortField = 'name' | 'email' | 'group' | 'phone';
export type SortOrder = 'asc' | 'desc';