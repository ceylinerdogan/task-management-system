import { createSlice } from '@reduxjs/toolkit';

// Mock async thunks
export const createTask = jest.fn(() => ({ type: 'tasks/createTask/pending' }));
export const updateTask = jest.fn(() => ({ type: 'tasks/updateTask/pending' }));
export const deleteTask = jest.fn(() => ({ type: 'tasks/deleteTask/pending' }));
export const fetchTasks = jest.fn(() => ({ type: 'tasks/fetchTasks/pending' }));

const taskSlice = createSlice({
  name: 'tasks',
  initialState: {
    tasks: [],
    isLoading: false,
    error: null,
    filters: {
      sortBy: 'createdAt',
      order: 'desc',
    },
  },
  reducers: {},
});

export default taskSlice.reducer;
