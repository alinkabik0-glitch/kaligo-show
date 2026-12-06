export interface ShowItem {
  id: string;
  numberCode: string;
  title: string;
  subtitle: string;
  eventTag: string;
  venue: string;
  dancersRange: string;
  duration: string; 
  price: number;
  image: string;
  videoUrl?: string; 
  category: 'stage' | 'welcome' | 'interactive';
}