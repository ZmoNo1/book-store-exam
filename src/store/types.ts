export interface Book {
  id: string;
  title: string;
  price: string;
  category: string;
  description: string;
}

export interface BookState {
  list: Book[];
}