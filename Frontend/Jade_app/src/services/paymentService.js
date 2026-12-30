import api from './api';

const paymentService = {
  createOrder: async (items) => {
    const { data } = await api.post('/payments/create-order', { items });
    return data;
  },

  verifyPayment: async (paymentData) => {
    const { data } = await api.post('/payments/verify', paymentData);
    return data;
  },

  getHistory: async (params = {}) => {
    const { data } = await api.get('/payments/history', { params });
    return data;
  },

  getById: async (id) => {
    const { data } = await api.get(`/payments/${id}`);
    return data;
  },

  requestRefund: async (paymentId, reason) => {
    const { data } = await api.post(`/payments/${paymentId}/refund`, { reason });
    return data;
  },

  // Admin
  getAllPayments: async (params = {}) => {
    const { data } = await api.get('/admin/payments', { params });
    return data;
  },
};

export default paymentService;
