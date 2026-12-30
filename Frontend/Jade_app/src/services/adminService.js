import api from './api';

const adminService = {
  getStats: async () => {
    const { data } = await api.get('/admin/stats');
    return data;
  },

  getStudents: async () => {
    const { data } = await api.get('/admin/students');
    return data;
  },

  getUsers: async () => {
    const { data } = await api.get('/admin/users');
    return data;
  },

  deleteUser: async (id) => {
    const { data } = await api.delete(`/admin/users/${id}`);
    return data;
  },

  getOrders: async () => {
    const { data } = await api.get('/admin/orders');
    return data;
  },

  getPayments: async () => {
    const { data } = await api.get('/admin/payments');
    return data;
  },
};

export default adminService;
