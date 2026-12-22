import { CategoryTabItem } from "../../../components/common/categorytabs";


export type MyEventCategory = 'upcoming' | 'registration' | 'past';

export interface MyEventTab extends CategoryTabItem {
  value: MyEventCategory;
}

export interface MyEventsCategoriesProps {
  value: MyEventCategory;
  onChange: (value: MyEventCategory) => void;
}