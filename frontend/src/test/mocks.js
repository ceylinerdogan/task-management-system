// Mock the API module
export const mockApi = {
  get: jest.fn(),
  post: jest.fn(),
  put: jest.fn(),
  delete: jest.fn(),
};

// Mock react-hot-toast
export const mockToast = {
  success: jest.fn(),
  error: jest.fn(),
  loading: jest.fn(),
};

// Mock react-router-dom
export const mockNavigate = jest.fn();
export const mockUseNavigate = () => mockNavigate;

// Mock location
export const mockLocation = {
  pathname: '/',
  search: '',
  hash: '',
  state: null,
};

// Setup default mocks
export const setupMocks = () => {
  // Mock API
  jest.mock('../lib/api', () => mockApi);
  
  // Mock toast notifications
  jest.mock('react-hot-toast', () => ({
    __esModule: true,
    default: mockToast,
    toast: mockToast,
  }));
  
  // Mock react-router-dom
  jest.mock('react-router-dom', () => ({
    ...jest.requireActual('react-router-dom'),
    useNavigate: mockUseNavigate,
    useLocation: () => mockLocation,
  }));
};

// Reset all mocks
export const resetMocks = () => {
  Object.values(mockApi).forEach(mock => mock.mockReset());
  Object.values(mockToast).forEach(mock => mock.mockReset());
  mockNavigate.mockReset();
};
