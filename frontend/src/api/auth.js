import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api/users';

// Login user
export const loginUser = async (username, password) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/login`, {
      username,
      password
    });
    return response.data;
  } catch (error) {
    console.error('Error logging in:', error);
    throw error;
  }
};

// Register user
export const registerUser = async (username, password) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/register`, {
      username,
      password
    });
    return response.data;
  } catch (error) {
    console.error('Error registering:', error);
    throw error;
  }
};

// Get session from localStorage
export const getSession = () => {
  const session = localStorage.getItem('userSession');
  return session ? JSON.parse(session) : null;
};

// Save session to localStorage
export const saveSession = (user) => {
  localStorage.setItem('userSession', JSON.stringify(user));
};

// Clear session
export const clearSession = () => {
  localStorage.removeItem('userSession');
};
