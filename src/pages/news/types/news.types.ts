export interface NewsPageData {
  title: string;
  description: string;
  categories: {
    label: string;
    value: string;
  }[];
  dateOptions: {
    label: string;
    value: string;
  }[];
}