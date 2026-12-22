
export interface AffiliationHistoryItem {
  title: string;
  description?: string;
  date?: string;
}

export interface AffiliationHistoryData {
  title: string;
  items: AffiliationHistoryItem[];
}
