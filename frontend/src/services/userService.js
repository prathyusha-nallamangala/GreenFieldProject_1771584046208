import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

const userService = {
  getUsers: async () => {
    return axios.get(`${API_BASE_URL}/users`);
  },

  getUser: async (id) => {
    return axios.get(`${API_BASE_URL}/users/${id}`);
  },

  createUser: async (userData) => {
    return axios.post(`${API_BASE_URL}/users`, userData);
  },

  updateUser: async (id, userData) => {
    return axios.put(`${API_BASE_URL}/users/${id}`, userData);
  },

  deactivateUser: async (id) => {
    return axios.put(`${API_BASE_URL}/users/${id}/deactivate`);
  },

  deleteUser: async (id) => {
    return axios.delete(`${API_BASE_URL}/users/${id}`);
  },

  assignRoles: async (id, roles) => {
    return axios.put(`${API_BASE_URL}/users/${id}/roles`, { roles });
  },
};

export default userService;
