import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Book, BookState } from './types';

const initialState: BookState = {
  list: [],
};

const bookSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    addBook: (state, action: PayloadAction<Book>) => {
      state.list.push(action.payload);
    },
    updateBook: (state, action: PayloadAction<Book>) => {
      const index = state.list.find(b => b.id === action.payload.id);
      if (index) Object.assign(index, action.payload);
    },
    deleteBook: (state, action: PayloadAction<string>) => {
      state.list = state.list.filter(b => b.id !== action.payload);
    },
    batchDelete: (state, action: PayloadAction<string[]>) => {
      state.list = state.list.filter(b => !action.payload.includes(b.id));
    },
  },
});

export const { addBook, updateBook, deleteBook, batchDelete } = bookSlice.actions;
export default bookSlice.reducer;