import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';

// Mock slices
const mockAuthSlice = (state = {}) => state;
const mockTaskSlice = (state = {}) => state;

// Create a test store with initial state
export const createTestStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      auth: mockAuthSlice,
      tasks: mockTaskSlice,
    },
    preloadedState: initialState,
  });
};

// Custom render function with providers
export const renderWithProviders = (
  ui,
  {
    preloadedState = {},
    store = createTestStore(preloadedState),
    ...renderOptions
  } = {}
) => {
  const Wrapper = ({ children }) => (
    <Provider store={store}>
      <BrowserRouter>
        {children}
      </BrowserRouter>
    </Provider>
  );

  return { store, ...render(ui, { wrapper: Wrapper, ...renderOptions }) };
};

// Mock user data for testing
export const mockUser = {
  id: 'user123',
  username: 'testuser',
  createdAt: '2024-01-01T00:00:00.000Z',
};

// Mock task data for testing
export const mockTask = {
  id: 'task123',
  title: 'Test Task',
  description: 'Test Description',
  status: 'PENDING',
  createdAt: '2024-01-01T00:00:00.000Z',
  updatedAt: '2024-01-01T00:00:00.000Z',
  userId: 'user123',
  user: mockUser,
};

// Mock tasks array
export const mockTasks = [
  mockTask,
  {
    id: 'task456',
    title: 'Another Test Task',
    description: 'Another Description',
    status: 'COMPLETED',
    createdAt: '2024-01-02T00:00:00.000Z',
    updatedAt: '2024-01-02T00:00:00.000Z',
    userId: 'user123',
    user: mockUser,
  },
];

// Mock authenticated state
export const mockAuthenticatedState = {
  auth: {
    user: mockUser,
    token: 'mock-jwt-token',
    isAuthenticated: true,
    isLoading: false,
    error: null,
  },
  tasks: {
    tasks: mockTasks,
    isLoading: false,
    error: null,
    filters: {
      sortBy: 'createdAt',
      order: 'desc',
    },
  },
};

// Mock unauthenticated state
export const mockUnauthenticatedState = {
  auth: {
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
  },
  tasks: {
    tasks: [],
    isLoading: false,
    error: null,
    filters: {
      sortBy: 'createdAt',
      order: 'desc',
    },
  },
};

// Mock API responses
export const mockApiResponses = {
  loginSuccess: {
    data: {
      message: 'Login successful',
      user: mockUser,
      token: 'mock-jwt-token',
    },
  },
  registerSuccess: {
    data: {
      message: 'User registered successfully',
      user: mockUser,
      token: 'mock-jwt-token',
    },
  },
  tasksSuccess: {
    data: {
      tasks: mockTasks,
    },
  },
  taskCreateSuccess: {
    data: {
      message: 'Task created successfully',
      task: mockTask,
    },
  },
};

// Helper to wait for async operations
export const waitForAsync = () => new Promise(resolve => setTimeout(resolve, 0));
