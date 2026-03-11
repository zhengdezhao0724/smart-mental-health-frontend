import request from '../utils/request';

export const getRecommendedInventories = () => {
  return request.get('/api/inventory/recommended');
};

export const getInventoryList = (params: {
  page: number;
  size: number;
  schoolStage?: string;
  module?: string;
  type?: string;
  name?: string;
}) => {
  return request.get('/api/inventory/list', { params });
};

export const getInventoryCount = () => {
  return request.get('/api/inventory/count');
};
