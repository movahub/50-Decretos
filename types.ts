
export interface Decree {
  id: number;
  title: string;
  text: string;
  kabbalahInsight: string;
}

export interface Chapter {
  id: number;
  title: string;
  description: string;
  decrees: Decree[];
}

export type ViewState = 'login' | 'cover' | 'index' | 'intro' | 'chapter' | 'conclusion' | 'oracle';
