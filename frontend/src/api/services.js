import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api/services';

// Get all services
export const getAllServices = async () => {
  try {
    const response = await axios.get(API_BASE_URL);
    return response.data;
  } catch (error) {
    console.error('Error fetching services:', error);
    throw error;
  }
};

// Get single service by code
export const getServiceByCode = async (code) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/${code}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching service:', error);
    throw error;
  }
};

// Create new service
export const createService = async (serviceData) => {
  try {
    const response = await axios.post(API_BASE_URL, serviceData);
    return response.data;
  } catch (error) {
    console.error('Error creating service:', error);
    throw error;
  }
};

// Update service
export const updateService = async (code, serviceData) => {
  try {
    const response = await axios.put(`${API_BASE_URL}/${code}`, serviceData);
    return response.data;
  } catch (error) {
    console.error('Error updating service:', error);
    throw error;
  }
};

// Delete service
export const deleteService = async (code) => {
  try {
    const response = await axios.delete(`${API_BASE_URL}/${code}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting service:', error);
    throw error;
  }
};
